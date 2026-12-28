import { util } from "@prismatic-io/spectral";
import type { HttpClient } from "@prismatic-io/spectral/http";
import { MAX_PAGE_SIZE } from "../constants";
import type { ListPages, ListResponse } from "../types";

const fetchData = async <T>(
  client: HttpClient,
  url: string,
  params: Record<string, unknown> | undefined = undefined,
): Promise<ListResponse<T>> => {
  const { data: body } = await client.get<ListResponse<T> | T>(url, { params });
  const { data, pages } = body as ListResponse<T>;
  if (Array.isArray(data)) {
    return { data, pages: pages || null };
  }

  return { data: [body as T], pages: null };
};

const getNextPageParams = (
  pages: ListPages | null,
): Record<string, unknown> | undefined => {
  const next = pages?.next;
  if (!next) {
    return undefined;
  }
  if (util.types.isString(next)) {
    return util.types.isUrl(next)
      ? Object.fromEntries(new URL(next).searchParams)
      : undefined;
  }

  return next.starting_after
    ? { starting_after: next.starting_after }
    : undefined;
};

export const paginateRecords = async <T>(
  client: HttpClient,
  params: Record<string, unknown> | undefined = undefined,
  fetchAll = false,
  url: string,
): Promise<{
  data: T[];
  pages: ListPages | null;
}> => {
  if (!fetchAll) {
    return fetchData<T>(client, url, params);
  }

  const filters = {
    ...params,
    page: undefined,
    starting_after: undefined,
    per_page: MAX_PAGE_SIZE,
  };
  let records: T[] = [];
  let nextPageParams: Record<string, unknown> | undefined = {};
  let lastPages: ListPages | null = null;

  while (nextPageParams) {
    const { data, pages }: ListResponse<T> = await fetchData<T>(client, url, {
      ...filters,
      ...nextPageParams,
    });

    records = records.concat(data);
    lastPages = pages;
    nextPageParams = getNextPageParams(pages);
  }

  return {
    data: records,
    pages: lastPages,
  };
};
