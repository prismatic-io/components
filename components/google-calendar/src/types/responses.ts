export type ResponseHeaders = Record<
  string,
  string | string[] | number | undefined
>;

export interface ApiResponse<T> {
  data: T;
  headers: Iterable<[string, string]> | ResponseHeaders;
  status: number;
  statusText: string;
  url: string;
}

export interface FormattedResponse<T> {
  data: T;
  headers: ResponseHeaders;
  status: number;
  statusText: string;
  request: { responseURL: string };
}
