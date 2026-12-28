export interface Pages {
  type: string;
  page: number;
  per_page: number;
  next: {
    starting_after: string | undefined;
  } | null;
  total_pages: number;
}

export interface ListPages extends Omit<Pages, "next"> {
  next: Pages["next"] | string;
}

export interface ListResponse<T> {
  data: T[];
  pages: ListPages | null;
}

export interface CustomAttributes {
  [key: string]: unknown;
}
