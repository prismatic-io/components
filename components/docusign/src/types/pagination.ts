import type { HttpClient } from "@prismatic-io/spectral/http";

export interface DocuSignListResponse {
  resultSetSize?: string;
  totalSetSize?: string;
  startPosition?: string;
  endPosition?: string;
  nextUri?: string;
  [key: string]: unknown;
}

export interface PaginateOptions {
  client: HttpClient;
  endpoint: string;
  fetchAll: boolean;
  itemsKey: string;
  params?: Record<string, unknown>;
  count?: string;
  startPosition?: string;
}
