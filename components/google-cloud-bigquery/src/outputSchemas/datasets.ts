export const datasetOutputSchema = {
  type: "object" as const,
  properties: {
    kind: { type: "string" },
    etag: { type: "string" },
    id: { type: "string" },
    selfLink: { type: "string" },
    datasetReference: {
      type: "object" as const,
      properties: {
        datasetId: { type: "string" },
        projectId: { type: "string" },
      },
    },
    friendlyName: { type: "string" },
    description: { type: "string" },
    defaultTableExpirationMs: { type: "string" },
    defaultPartitionExpirationMs: { type: "string" },
    labels: { type: "object" },
    access: {
      type: "array",
      items: {
        type: "object" as const,
        properties: {
          role: { type: "string" },
          userByEmail: { type: "string" },
          groupByEmail: { type: "string" },
          domain: { type: "string" },
          specialGroup: { type: "string" },
          iamMember: { type: "string" },
          view: {
            type: "object" as const,
            properties: {
              projectId: { type: "string" },
              datasetId: { type: "string" },
              tableId: { type: "string" },
            },
          },
          routine: {
            type: "object" as const,
            properties: {
              projectId: { type: "string" },
              datasetId: { type: "string" },
              routineId: { type: "string" },
            },
          },
          dataset: {
            type: "object" as const,
            properties: {
              dataset: {
                type: "object" as const,
                properties: {
                  projectId: { type: "string" },
                  datasetId: { type: "string" },
                },
              },
              targetTypes: {
                type: "array",
                items: { type: "string" },
              },
            },
          },
        },
      },
    },
    creationTime: { type: "string" },
    lastModifiedTime: { type: "string" },
    location: { type: "string" },
    defaultEncryptionConfiguration: {
      type: "object" as const,
      properties: {
        kmsKeyName: { type: "string" },
      },
    },
    satisfiesPzs: { type: "boolean" },
    satisfiesPzi: { type: "boolean" },
    isCaseInsensitive: { type: "boolean" },
    defaultCollation: { type: "string" },
    defaultRoundingMode: { type: "string" },
    maxTimeTravelHours: { type: "string" },
    tags: {
      type: "array",
      items: {
        type: "object" as const,
        properties: {
          tagKey: { type: "string" },
          tagValue: { type: "string" },
        },
      },
    },
    storageBillingModel: { type: "string" },
    type: { type: "string" },
  },
  required: ["kind", "etag", "id", "datasetReference"],
};

export const listDatasetsOutputSchema = {
  type: "object" as const,
  properties: {
    kind: { type: "string" },
    etag: { type: "string" },
    nextPageToken: { type: "string" },
    datasets: {
      type: "array",
      items: {
        type: "object" as const,
        properties: {
          kind: { type: "string" },
          id: { type: "string" },
          datasetReference: {
            type: "object" as const,
            properties: {
              datasetId: { type: "string" },
              projectId: { type: "string" },
            },
          },
          friendlyName: { type: "string" },
          labels: { type: "object" },
          location: { type: "string" },
        },
      },
    },
  },
};

export const deleteDatasetOutputSchema = {
  type: "object" as const,
};
