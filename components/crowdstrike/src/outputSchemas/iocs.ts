import { falconEnvelope, falconErrorsSchema, identifierSchema } from "./common";

export const iocRecordSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" as const },
    type: { type: "string" as const },
    value: { type: "string" as const },
    action: { type: "string" as const },
    severity: { type: "string" as const },
    platforms: { type: "array" as const, items: { type: "string" as const } },
    host_groups: { type: "array" as const, items: { type: "string" as const } },
    tags: { type: "array" as const, items: { type: "string" as const } },
    description: { type: "string" as const },
    source: { type: "string" as const },
    applied_globally: { type: "boolean" as const },
    deleted: { type: "boolean" as const },
    expired: { type: "boolean" as const },
    expiration: { type: "string" as const, format: "date-time" },
    created_on: { type: "string" as const, format: "date-time" },
    modified_on: { type: "string" as const, format: "date-time" },
    created_by: { type: "string" as const },
    modified_by: { type: "string" as const },
    metadata: {
      type: "object" as const,
      properties: {
        av_hits: { type: "integer" as const },
        company_name: { type: "string" as const },
        file_description: { type: "string" as const },
        file_version: { type: "string" as const },
        filename: { type: "string" as const },
        original_filename: { type: "string" as const },
        product_name: { type: "string" as const },
        product_version: { type: "string" as const },
        signed: { type: "boolean" as const },
      },
    },
    mobile_action: { type: "string" as const },
    from_parent: { type: "boolean" as const },
    parent_cid_name: { type: "string" as const },
  },
};

const iocMetaSchema = {
  type: "object" as const,
  properties: {
    query_time: { type: "number" as const },
    powered_by: { type: "string" as const },
    trace_id: { type: "string" as const },
    pagination: {
      type: "object" as const,
      properties: {
        after: { type: "string" as const },
        limit: { type: "integer" as const },
        offset: { type: "integer" as const },
        total: { type: "integer" as const },
      },
    },
  },
};

const iocEnvelope = <TItems>(items: TItems) => ({
  type: "object" as const,
  properties: {
    meta: iocMetaSchema,
    resources: { type: "array" as const, items },
    errors: falconErrorsSchema,
  },
});

export const iocOutputSchema = iocEnvelope(iocRecordSchema);

export const deleteIocOutputSchema = iocEnvelope(identifierSchema);

export const listIocsOutputSchema = {
  type: "object" as const,
  properties: {
    resources: { type: "array" as const, items: iocRecordSchema },
    meta: iocMetaSchema,
  },
};

export const getIocDeviceCountOutputSchema = falconEnvelope({
  type: "object" as const,
  properties: {
    type: { type: "string" as const },
    value: { type: "string" as const },
    device_count: { type: "integer" as const },
    limit_exceeded: { type: "boolean" as const },
  },
});
