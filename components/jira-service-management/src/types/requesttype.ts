export interface RequestType {
  id: string;
  name: string;
  description: string;
  issueTypeId: string;
  serviceDeskId: string;
  helpText?: string;
  groupIds?: string[];
  icon?: { id: string; _links?: Record<string, unknown> };
  _links?: Record<string, unknown>;
}
