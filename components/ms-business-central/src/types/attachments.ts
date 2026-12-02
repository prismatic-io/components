export interface Attachment {
  "@odata.context": string;
  "@odata.etag": string;
  id: string;
  parentId: string;
  fileName: string;
  byteSize: number;
  lastModifiedDateTime: string;
  parentType: string;
  "attachmentContent@odata.mediaEditLink": string;
  "attachmentContent@odata.mediaReadLink": string;
}
