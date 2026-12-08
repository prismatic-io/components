import { pollingTrigger } from "@prismatic-io/spectral";
import type { RetrieveMultipleRequest } from "dynamics-web-api";
import { createCrmClient } from "../client";
import { BATCH_SIZE } from "../constants";
import { pollChangesTriggerExamplePayload } from "../examplePayloads";
import { pollChangesTriggerInputs } from "../inputs";
import type { DynamicsChangesObject, DynamicsRecord, PollingState } from "../types";
import { paginateQueryEntities, planPollingChanges, resolvePollingRecordChanges } from "../util";

export const pollChangesTrigger = pollingTrigger({
  display: {
    label: "New and Updated Records",
    description:
      "Retrieves existing and ongoing records for a specified Microsoft Dynamics 365 entity type. Load history once, check for changes on a schedule, or both.",
  },
  examplePayload: pollChangesTriggerExamplePayload,
  inputs: pollChangesTriggerInputs,
  perform: async (context, payload, params) => {
    const now = new Date().toISOString();
    const pollState = context.polling.getState() as PollingState;
    const isBackfill = !pollState?.lastPolledAt && Boolean(params.lookBackDate);
    const lastPolledAt =
      pollState?.lastPolledAt || (params.lookBackDate ? `${params.lookBackDate}T00:00:00Z` : now);

    const modifiedFilter = `modifiedon ge ${lastPolledAt}`;
    const filter = params.filterExpression
      ? `(${params.filterExpression}) and (${modifiedFilter})`
      : modifiedFilter;

    const request: RetrieveMultipleRequest = {
      collection: params.entityType,
      filter,
      orderBy: ["modifiedon asc"],
    };

    const client = await createCrmClient(params.connection, context.debug.enabled);
    const retrieveFn = async (pageId?: string) => {
      const result = await client.retrieveMultiple(request, pageId);
      return result as unknown as Record<string, unknown>;
    };

    const { data } = await paginateQueryEntities(retrieveFn, true);
    const records = ((data as Record<string, unknown>)?.value ?? []) as DynamicsRecord[];

    const { created, updated, nextState } = planPollingChanges(
      records,
      lastPolledAt,
      pollState?.boundaryEtags,
      {
        created: isBackfill || params.showNewRecords,
        updated: isBackfill || params.showUpdatedRecords,
      }
    );

    const totalMatched = created.length + updated.length;

    context.polling.setState(nextState);

    if (context.debug.enabled) {
      context.logger.debug(
        `Polled ${params.entityType}: ${records.length} fetched, ${created.length} created, ${updated.length} updated`
      );
    }

    return {
      payload: { ...payload, body: { data: { created, updated } } },
      polledNoChanges: totalMatched === 0,
    };
  },
  triggerResolverSupport: "valid",
  batchConfig: { batchSize: BATCH_SIZE },
  triggerResolver: {
    resolveItems: (_context, result) => {
      const data = result.payload.body.data as DynamicsChangesObject | undefined;
      return resolvePollingRecordChanges(data);
    },
  },
});
