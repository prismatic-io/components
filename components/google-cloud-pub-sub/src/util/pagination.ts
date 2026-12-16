import type { GenericListMethod, GoogleListResponse, PaginatedResponse } from "../types";

export async function paginateAll<
  T,
  TParams extends Record<string, unknown> = Record<string, unknown>,
>(
  listMethod: GenericListMethod<TParams>,
  params: TParams,
  dataKey: string,
  fetchAll: boolean,
): Promise<PaginatedResponse<T>> {
  const results: T[] = [];
  let pageToken: string | undefined;

  do {
    const requestParams = pageToken ? { ...params, pageToken } : params;
    const response = (await listMethod(requestParams)) as GoogleListResponse;
    const items = response.data[dataKey];

    if (items && Array.isArray(items)) {
      results.push(...items);
    }

    const nextToken = response.data.nextPageToken;
    pageToken = nextToken || undefined;

    if (!fetchAll) {
      break;
    }
  } while (pageToken);

  return {
    nextPageToken: fetchAll ? undefined : pageToken,
    [dataKey]: results,
  };
}
