const tableReferenceSchema = {
  type: "object" as const,
  properties: {
    projectId: { type: "string" },
    datasetId: { type: "string" },
    tableId: { type: "string" },
  },
};

const tableSchemaFieldSchema = {
  type: "object" as const,
  properties: {
    name: { type: "string" },
    type: { type: "string" },
    mode: { type: "string" },
    description: { type: "string" },
    fields: { type: "array" },
  },
};

export const tableOutputSchema = {
  type: "object" as const,
  properties: {
    kind: { type: "string" },
    etag: { type: "string" },
    id: { type: "string" },
    selfLink: { type: "string" },
    tableReference: tableReferenceSchema,
    friendlyName: { type: "string" },
    description: { type: "string" },
    labels: { type: "object" },
    schema: {
      type: "object" as const,
      properties: {
        fields: {
          type: "array",
          items: tableSchemaFieldSchema,
        },
      },
    },
    timePartitioning: {
      type: "object" as const,
      properties: {
        type: { type: "string" },
        expirationMs: { type: "string" },
        field: { type: "string" },
        requirePartitionFilter: { type: "boolean" },
      },
    },
    rangePartitioning: {
      type: "object" as const,
      properties: {
        field: { type: "string" },
        range: {
          type: "object" as const,
          properties: {
            start: { type: "string" },
            end: { type: "string" },
            interval: { type: "string" },
          },
        },
      },
    },
    clustering: {
      type: "object" as const,
      properties: {
        fields: {
          type: "array",
          items: { type: "string" },
        },
      },
    },
    requirePartitionFilter: { type: "boolean" },
    numBytes: { type: "string" },
    numLongTermBytes: { type: "string" },
    numRows: { type: "string" },
    creationTime: { type: "string" },
    expirationTime: { type: "string" },
    lastModifiedTime: { type: "string" },
    type: { type: "string" },
    view: {
      type: "object" as const,
      properties: {
        query: { type: "string" },
        useLegacySql: { type: "boolean" },
        useExplicitColumnNames: { type: "boolean" },
        userDefinedFunctionResources: { type: "array" },
      },
    },
    materializedView: {
      type: "object" as const,
      properties: {
        query: { type: "string" },
        lastRefreshTime: { type: "string" },
        enableRefresh: { type: "boolean" },
        refreshIntervalMs: { type: "string" },
      },
    },
    externalDataConfiguration: { type: "object" },
    location: { type: "string" },
    streamingBuffer: {
      type: "object" as const,
      properties: {
        estimatedBytes: { type: "string" },
        estimatedRows: { type: "string" },
        oldestEntryTime: { type: "string" },
      },
    },
    encryptionConfiguration: {
      type: "object" as const,
      properties: {
        kmsKeyName: { type: "string" },
      },
    },
    numPhysicalBytes: { type: "string" },
    numActiveLogicalBytes: { type: "string" },
    numLongTermLogicalBytes: { type: "string" },
    numTotalLogicalBytes: { type: "string" },
    numActivePhysicalBytes: { type: "string" },
    numLongTermPhysicalBytes: { type: "string" },
    numTotalPhysicalBytes: { type: "string" },
    numCurrentPhysicalBytes: { type: "string" },
    numTimeTravelPhysicalBytes: { type: "string" },
    defaultCollation: { type: "string" },
    defaultRoundingMode: { type: "string" },
    maxStaleness: { type: "string" },
  },
  required: ["kind", "etag", "id", "tableReference"],
};

export const listTablesOutputSchema = {
  type: "object" as const,
  properties: {
    kind: { type: "string" },
    etag: { type: "string" },
    nextPageToken: { type: "string" },
    totalItems: { type: "integer" },
    tables: {
      type: "array",
      items: {
        type: "object" as const,
        properties: {
          kind: { type: "string" },
          id: { type: "string" },
          tableReference: tableReferenceSchema,
          friendlyName: { type: "string" },
          type: { type: "string" },
          creationTime: { type: "string" },
          expirationTime: { type: "string" },
          labels: { type: "object" },
          view: {
            type: "object" as const,
            properties: {
              useLegacySql: { type: "boolean" },
            },
          },
        },
      },
    },
  },
};

export const deleteTableOutputSchema = {
  type: "object" as const,
};
