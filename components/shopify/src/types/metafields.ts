export interface Metafield {
  key: string;
  value: string;
  type: string;
  namespace: string;
  description: string | null;
  jsonValue: string;
  createdAt: string;
  updatedAt: string;
  owner: Record<string, string> | null;
}

export interface DeletedMetafield {
  key: string;
  namespace: string;
  ownerId: string;
}
