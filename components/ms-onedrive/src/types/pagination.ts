export interface GraphListResponse<T> {
  value: T[];
  "@odata.context"?: string;
}

export interface GraphPageResponse<T> {
  value?: T[];
  "@odata.nextLink"?: string;
}
