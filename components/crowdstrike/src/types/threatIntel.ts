export interface IntelBaseParams {
  pagination: { limit?: number; offset?: number };
  filter?: string;
  query?: string;
  sort?: string;
}
