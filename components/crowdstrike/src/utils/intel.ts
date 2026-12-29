import type { IntelBaseParams } from "../types";

export const baseIntelParams = (
  params: IntelBaseParams,
): Record<string, string | number | undefined> => ({
  filter: params.filter,
  q: params.query,
  limit: params.pagination.limit,
  offset: params.pagination.offset,
  sort: params.sort,
});
