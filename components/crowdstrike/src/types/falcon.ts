interface FalconPagination {
  offset?: number | string;
  limit?: number;
  total?: number;
  after?: string;
  next?: string;
}

export interface FalconMeta {
  query_time?: number;
  powered_by?: string;
  trace_id?: string;
  pagination?: FalconPagination;
}

export interface FalconError {
  code: number;
  message: string;
  id?: string;
}

export interface FalconResponse<TResource = unknown> {
  meta?: FalconMeta;
  resources?: TResource[];
  errors?: FalconError[];
}

export interface FalconErrorResponse {
  status?: number;
  data?: FalconResponse;
}

export interface FalconTokenResponse {
  access_token: string;
  expires_in: number;
  token_type: string;
}

export interface FalconActionParameter {
  name: string;
  value: string;
}
