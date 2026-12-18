const routineReferenceSchema = {
  type: "object" as const,
  properties: {
    projectId: { type: "string" },
    datasetId: { type: "string" },
    routineId: { type: "string" },
  },
};

export const routineOutputSchema = {
  type: "object" as const,
  properties: {
    kind: { type: "string" },
    etag: { type: "string" },
    routineReference: routineReferenceSchema,
    routineType: { type: "string" },
    creationTime: { type: "string" },
    lastModifiedTime: { type: "string" },
    language: { type: "string" },
    arguments: {
      type: "array",
      items: {
        type: "object" as const,
        properties: {
          name: { type: "string" },
          argumentKind: { type: "string" },
          mode: { type: "string" },
          dataType: { type: "object" },
          isAggregate: { type: "boolean" },
        },
      },
    },
    returnType: { type: "object" },
    returnTableType: { type: "object" },
    importedLibraries: {
      type: "array",
      items: { type: "string" },
    },
    definitionBody: { type: "string" },
    description: { type: "string" },
    determinismLevel: { type: "string" },
    remoteFunctionOptions: {
      type: "object" as const,
      properties: {
        endpoint: { type: "string" },
        connection: { type: "string" },
        userDefinedContext: { type: "object" },
        maxBatchingRows: { type: "string" },
      },
    },
    sparkOptions: {
      type: "object" as const,
      properties: {
        connection: { type: "string" },
        runtimeVersion: { type: "string" },
        containerImage: { type: "string" },
        properties: { type: "object" },
        mainFileUri: { type: "string" },
        pyFileUris: { type: "array", items: { type: "string" } },
        jarUris: { type: "array", items: { type: "string" } },
        fileUris: { type: "array", items: { type: "string" } },
        archiveUris: { type: "array", items: { type: "string" } },
        mainClass: { type: "string" },
      },
    },
  },
  required: ["etag", "routineReference", "routineType"],
};

export const listRoutinesOutputSchema = {
  type: "object" as const,
  properties: {
    routines: {
      type: "array",
      items: routineOutputSchema,
    },
    nextPageToken: { type: "string" },
  },
};

export const deleteRoutineOutputSchema = {
  type: "object" as const,
};
