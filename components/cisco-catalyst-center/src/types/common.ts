export interface CatalystCenterConnectionFields {
  username: string;
  password: string;
  baseUrl?: string;
  host?: string;
  port?: string;
  ignoreSslErrors?: boolean;
}

export interface AuthTokenResponse {
  Token: string;
}

export interface IntentApiResponse<T> {
  response: T;
  version?: string;
}

export interface TaskReference {
  taskId: string;
  url: string;
}

export interface ExecutionReference {
  executionId: string;
  executionStatusUrl: string;
  message?: string;
}

export interface PaginatedFetchOptions {
  path: string;
  fetchAll: boolean;
  params?: Record<string, unknown>;
  offset?: number;
  limit?: number;
}
