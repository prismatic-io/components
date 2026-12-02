export interface MultipleItemsResponse<T> {
  value: T;
  "@odata.nextLink": string;
  "@odata.context": string;
}
