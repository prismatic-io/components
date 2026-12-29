import type { HttpClient } from "@prismatic-io/spectral/dist/clients/http";
import { AFTER_PAGE_CURSOR, MAX_PAGE_SIZE, MAX_PAGES } from "../constants";
import type {
  FalconResponse,
  PageCursor,
  PageParams,
  PagedResult,
} from "../types";

export const collectPaged = async <TResource>(
  client: HttpClient,
  path: string,
  params: PageParams,
  fetchAll: boolean,
  maxPages: number = MAX_PAGES,
  maxWindow: number = Number.POSITIVE_INFINITY,
): Promise<PagedResult<TResource>> => {
  const firstResponse = await client.get<FalconResponse<TResource>>(path, {
    params,
  });

  const resources = [...(firstResponse.data.resources ?? [])];
  let meta = firstResponse.data.meta;

  if (!fetchAll) {
    return { resources, meta };
  }

  const pageSize = params.limit ?? meta?.pagination?.limit ?? MAX_PAGE_SIZE;
  const total = meta?.pagination?.total ?? resources.length;
  let offset = (params.offset ?? 0) + resources.length;
  let pages = 1;

  while (resources.length < total && pages < maxPages) {
    const limit = Math.min(pageSize, maxWindow - offset);
    if (limit <= 0) {
      break;
    }

    const { data } = await client.get<FalconResponse<TResource>>(path, {
      params: { ...params, limit, offset },
    });

    const page = data.resources ?? [];
    meta = data.meta;
    if (page.length === 0) {
      break;
    }

    resources.push(...page);
    offset += page.length;
    pages += 1;
  }

  return { resources, meta };
};

export const collectPagedByToken = async <TResource>(
  client: HttpClient,
  path: string,
  params: Record<string, unknown>,
  fetchAll: boolean,
  cursor: PageCursor = AFTER_PAGE_CURSOR,
  maxPages: number = MAX_PAGES,
): Promise<PagedResult<TResource>> => {
  const firstResponse = await client.get<FalconResponse<TResource>>(path, {
    params,
  });

  const resources = [...(firstResponse.data.resources ?? [])];
  let meta = firstResponse.data.meta;
  let token = meta?.pagination?.[cursor.field];
  let pages = 1;

  if (!fetchAll) {
    return { resources, meta };
  }

  while (token && pages < maxPages) {
    const { data } = await client.get<FalconResponse<TResource>>(path, {
      params: { ...params, [cursor.param]: token },
    });

    const page = data.resources ?? [];
    meta = data.meta;
    if (page.length === 0) {
      break;
    }

    resources.push(...page);
    token = data.meta?.pagination?.[cursor.field];
    pages += 1;
  }

  return { resources, meta };
};
