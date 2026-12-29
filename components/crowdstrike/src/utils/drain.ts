import { util } from "@prismatic-io/spectral";
import type { HttpClient } from "@prismatic-io/spectral/dist/clients/http";
import { ASCENDING_SORT_SUFFIX, MAX_TIE_GROUP_SIZE } from "../constants";
import type {
  FalconDrainOptions,
  FalconDrainResult,
  FalconPolledRecord,
} from "../types";
import { hydrateByIds, queryThenHydrate } from "./hydrate";
import { collectPaged } from "./pagination";
import {
  buildWatermarkFilter,
  isLaterTimestamp,
  timestampOf,
} from "./watermark";

const assertRecordShape = (
  sample: FalconPolledRecord,
  options: FalconDrainOptions,
): void => {
  if (!(options.idField in sample)) {
    throw new Error(
      `Records returned by ${options.queryPath} have no "${options.idField}" property, so this trigger cannot identify them. This is a defect in the trigger definition rather than a configuration error.`,
    );
  }
  if (!(options.timestampField in sample)) {
    throw new Error(
      `Records returned by ${options.queryPath} have no "${options.timestampField}" property, so this trigger cannot track its position. This is a defect in the trigger definition rather than a configuration error.`,
    );
  }
};

const isAlreadyEmitted = (
  record: FalconPolledRecord,
  options: FalconDrainOptions,
): boolean =>
  options.boundaryIds.has(util.types.toString(record[options.idField])) &&
  !isLaterTimestamp(
    timestampOf(record, options.timestampField),
    options.watermark,
  );

const isDeliverable = (
  record: FalconPolledRecord,
  options: FalconDrainOptions,
): boolean => {
  const timestamp = timestampOf(record, options.timestampField);
  return (
    !isAlreadyEmitted(record, options) &&
    !isLaterTimestamp(options.watermark, timestamp) &&
    !isLaterTimestamp(timestamp, options.horizon)
  );
};

const drainPage = async (
  client: HttpClient,
  options: FalconDrainOptions,
  filter: string,
): Promise<FalconDrainResult> => {
  const { resources, ids } = await queryThenHydrate<FalconPolledRecord>(
    client,
    options.queryPath,
    options.entitiesPath,
    {
      ...options.queryParams,
      filter,
      sort: `${options.timestampField}${ASCENDING_SORT_SUFFIX}`,
      limit: options.limit,
    },
    false,
    options.bodyKey,
  );

  if (resources.length > 0) {
    assertRecordShape(resources[0], options);
  }

  return {
    records: resources.filter((record) => isDeliverable(record, options)),
    hasMore: ids.length >= options.limit,
  };
};

const drainTieGroup = async (
  client: HttpClient,
  options: FalconDrainOptions,
): Promise<FalconDrainResult> => {
  const { resources: ids } = await collectPaged<string>(
    client,
    options.queryPath,
    {
      ...options.queryParams,
      filter: buildWatermarkFilter(options, "="),
      sort: `${options.timestampField}${ASCENDING_SORT_SUFFIX}`,
      limit: MAX_TIE_GROUP_SIZE,
    },
    false,
  );

  if (ids.length >= MAX_TIE_GROUP_SIZE) {
    throw new Error(
      `Cannot advance the polling cursor: at least ${MAX_TIE_GROUP_SIZE} records share the ` +
        `${options.timestampField} value ${options.watermark}, which is more than this trigger ` +
        "can read in one request. Narrow the trigger's Filter so fewer records share one timestamp.",
    );
  }

  const unemitted = ids
    .filter((id) => !options.boundaryIds.has(id))
    .slice(0, options.limit);
  if (unemitted.length === 0) {
    return drainPage(client, options, buildWatermarkFilter(options, ">"));
  }

  const resources = await hydrateByIds<FalconPolledRecord>(
    client,
    options.entitiesPath,
    unemitted,
    options.bodyKey,
  );
  if (resources.length > 0) {
    assertRecordShape(resources[0], options);
  }
  return {
    records: resources.filter((record) => isDeliverable(record, options)),
    hasMore: true,
  };
};

export const drainFreshRecords = async (
  client: HttpClient,
  options: FalconDrainOptions,
): Promise<FalconDrainResult> => {
  const page = await drainPage(
    client,
    options,
    buildWatermarkFilter(options, ">="),
  );
  if (page.records.length > 0 || !page.hasMore) {
    return page;
  }
  return drainTieGroup(client, options);
};
