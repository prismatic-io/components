export type PaginatedResponse<T> = {
  nextPageToken?: string;
  [key: string]: T[] | string | undefined;
};

export interface GoogleListResponse {
  data: { nextPageToken?: string; [key: string]: unknown };
}

export type GenericListMethod<TParams> = (
  params: TParams & { pageToken?: string },
) => Promise<unknown> | PromiseLike<unknown>;
