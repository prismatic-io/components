import type { HttpClient } from "@prismatic-io/spectral/http";

export interface PaginatedResponse<T> {
  [key: string]: T[] | number | unknown;
  total_items: number;
}

export interface PaginatedRequestParams {
  client: HttpClient;
  endpoint: string;
  dataKey: string;
  fetchAll?: boolean;
  count?: number;
  offset?: number;
  params?: Record<string, unknown>;
}
