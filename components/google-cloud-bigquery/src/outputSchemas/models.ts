const modelReferenceSchema = {
  type: "object" as const,
  properties: {
    projectId: { type: "string" },
    datasetId: { type: "string" },
    modelId: { type: "string" },
  },
};

const standardSqlFieldSchema = {
  type: "object" as const,
  properties: {
    name: { type: "string" },
    type: {
      type: "object" as const,
      properties: {
        typeKind: { type: "string" },
      },
    },
  },
};

export const modelOutputSchema = {
  type: "object" as const,
  properties: {
    kind: { type: "string" },
    etag: { type: "string" },
    modelReference: modelReferenceSchema,
    creationTime: { type: "string" },
    lastModifiedTime: { type: "string" },
    description: { type: "string" },
    friendlyName: { type: "string" },
    labels: { type: "object" },
    expirationTime: { type: "string" },
    location: { type: "string" },
    encryptionConfiguration: {
      type: "object" as const,
      properties: {
        kmsKeyName: { type: "string" },
      },
    },
    modelType: { type: "string" },
    trainingRuns: {
      type: "array",
      items: { type: "object" },
    },
    featureColumns: {
      type: "array",
      items: standardSqlFieldSchema,
    },
    labelColumns: {
      type: "array",
      items: standardSqlFieldSchema,
    },
    hparamSearchSpaces: { type: "object" },
    defaultTrialId: { type: "string" },
    hparamTrials: {
      type: "array",
      items: { type: "object" },
    },
    optimalTrialIds: {
      type: "array",
      items: { type: "string" },
    },
    bestTrialId: { type: "string" },
  },
  required: [
    "etag",
    "modelReference",
    "modelType",
    "creationTime",
    "lastModifiedTime",
  ],
};

export const listModelsOutputSchema = {
  type: "object" as const,
  properties: {
    models: {
      type: "array",
      items: modelOutputSchema,
    },
    nextPageToken: { type: "string" },
  },
};

export const deleteModelOutputSchema = {
  type: "object" as const,
};
