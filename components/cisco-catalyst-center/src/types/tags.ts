export interface TagRecord {
  id?: string;
  name?: string;
  description?: string;
  systemTag?: boolean;
  instanceTenantId?: string;
  dynamicRules?: {
    memberType?: string;
    rules?: Record<string, unknown>;
  }[];
}

export interface TagMember {
  id?: string;
  instanceUuid?: string;
}
