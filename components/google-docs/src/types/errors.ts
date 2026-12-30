export type RequestConfig = Record<string, unknown>;

export interface SerializedRequestError extends Record<string, unknown> {
  config?: RequestConfig;
  response?: Record<string, unknown> & { config?: RequestConfig };
}
