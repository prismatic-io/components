export interface PageInfo {
  hasNextPage: boolean;
  endCursor: string | null;
}

export type Nodes = Record<string, unknown>[];

export interface ObjectNodes<T> {
  nodes: T[];
  pageInfo: PageInfo;
}

export interface RestPagination {
  pagination: { next: { page_info: string | null; rel: string } } | null;
  pageInfo: string | null;
  rel: string | null;
}
