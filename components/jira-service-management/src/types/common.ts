export interface PagedResponse<T> {
  values: T[];
  start: number;
  limit: number;
  isLastPage: boolean;
  size?: number;
  _links?: Record<string, unknown>;
  _expands?: string[];
}

export interface OpsPagedResponse<T> {
  values: T[];
  links?: { next?: string; prev?: string };
  count?: number;
}

export interface AssetsPagedResponse<T> {
  values: T[];
  startAt: number;
  maxResults: number;
  total: number;
  isLast: boolean;
}

export interface DateField {
  iso8601?: string;
  jira?: string;
  friendly?: string;
  epochMillis?: number;
}

export interface User {
  accountId: string;
  displayName: string;
  emailAddress?: string;
  active?: boolean;
}

export interface AccessibleResource {
  id: string;
  name: string;
  url: string;
  scopes?: string[];
  avatarUrl?: string;
}
