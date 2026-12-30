import type { ApiResponse, FormattedResponse } from "../types";

export const formatResponse = <T>({
  data,
  headers,
  status,
  statusText,
  url,
}: ApiResponse<T>): FormattedResponse<T> => ({
  data,
  headers: Symbol.iterator in headers ? Object.fromEntries(headers) : headers,
  status,
  statusText,
  request: { responseURL: url },
});
