import type { FalconMeta } from "./falcon";

export interface PagedResult<TResource> {
  resources: TResource[];
  meta?: FalconMeta;
}

export interface PageParams {
  [key: string]: unknown;
  limit?: number;
  offset?: number;
}

export interface PageCursor {
  param: "after" | "offset";
  field: "after" | "next";
}

export interface QueryThenHydrateResult<TResource> {
  resources: TResource[];
  ids: string[];
  meta?: FalconMeta;
}
