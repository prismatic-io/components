import type { HttpClient } from "@prismatic-io/spectral/dist/clients/http";
import { DEFAULT_PAGE_SIZE, FIRST_OFFSET, MAX_PAGES } from "../constants";
import type { IntentApiResponse, PaginatedFetchOptions } from "../types";

export const boundaryPageSize = (
  offset: number,
  pageSizes: number[],
): number | undefined =>
  pageSizes.find((size) => (offset - FIRST_OFFSET) % size === 0);

const identityOf = (item: unknown): string | undefined => {
  if (!item || typeof item !== "object") {
    return undefined;
  }

  const record = item as Record<string, unknown>;
  const id =
    record.id ??
    record.instanceUuid ??
    record.taskId ??
    record.issueId ??
    record.siteId;
  return typeof id === "string" ? id : undefined;
};

export const fetchPaginated = async <T>(
  client: HttpClient,
  { path, params = {}, fetchAll, offset, limit }: PaginatedFetchOptions,
): Promise<T[]> => {
  const pageSize = limit && limit > 0 ? limit : DEFAULT_PAGE_SIZE;
  let currentOffset = offset && offset > 0 ? offset : FIRST_OFFSET;
  const results: T[] = [];
  const seen = new Set<string>();

  for (let page = 0; page < MAX_PAGES; page++) {
    const { data } = await client.get<IntentApiResponse<T[]>>(path, {
      params: {
        ...params,
        offset: currentOffset,
        limit: pageSize,
      },
    });

    const batch = Array.isArray(data?.response) ? data.response : [];
    let added = 0;

    for (const item of batch) {
      const identity = identityOf(item);

      if (identity !== undefined) {
        if (seen.has(identity)) {
          continue;
        }
        seen.add(identity);
      }

      results.push(item);
      added += 1;
    }

    if (!fetchAll || batch.length < pageSize || added === 0) {
      return results;
    }

    currentOffset += pageSize;
  }

  throw new Error(
    `Stopped after ${MAX_PAGES} pages of ${pageSize} records without reaching the end of ${path}. Narrow the request with filters or a shorter time window.`,
  );
};
