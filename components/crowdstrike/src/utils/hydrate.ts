import type { HttpClient } from "@prismatic-io/spectral/dist/clients/http";
import type { FalconResponse, QueryThenHydrateResult } from "../types";
import {
  FALCON_ENTITIES_BODY_KEY,
  type FalconEntitiesBodyKey,
  HYDRATE_BATCH_SIZE,
  MAX_PAGES,
} from "../constants";
import { collectPaged } from "./pagination";

const chunk = <TItem>(items: TItem[], size: number): TItem[][] => {
  const batches: TItem[][] = [];
  for (let index = 0; index < items.length; index += size) {
    batches.push(items.slice(index, index + size));
  }
  return batches;
};

export const hydrateByIds = async <TResource>(
  client: HttpClient,
  entitiesPath: string,
  identifiers: string[],
  bodyKey: FalconEntitiesBodyKey = FALCON_ENTITIES_BODY_KEY.IDS,
): Promise<TResource[]> => {
  if (identifiers.length === 0) {
    return [];
  }

  const batches = chunk(identifiers, HYDRATE_BATCH_SIZE);
  const resources: TResource[] = [];

  for (const batch of batches) {
    const { data } = await client.post<FalconResponse<TResource>>(
      entitiesPath,
      {
        [bodyKey]: batch,
      },
    );
    resources.push(...(data.resources ?? []));
  }

  return resources;
};

export const queryThenHydrate = async <TResource>(
  client: HttpClient,
  queryPath: string,
  entitiesPath: string,
  params: Record<string, unknown>,
  fetchAll: boolean,
  bodyKey: FalconEntitiesBodyKey = FALCON_ENTITIES_BODY_KEY.IDS,
  maxWindow?: number,
): Promise<QueryThenHydrateResult<TResource>> => {
  const { resources: identifiers, meta } = await collectPaged<string>(
    client,
    queryPath,
    params,
    fetchAll,
    MAX_PAGES,
    maxWindow,
  );

  const resources = await hydrateByIds<TResource>(
    client,
    entitiesPath,
    identifiers,
    bodyKey,
  );

  return { resources, ids: identifiers, meta };
};
