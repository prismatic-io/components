export const catalystCenterTaskSchema = {
  type: "object" as const,
  properties: {
    additionalStatusURL: {
      type: "string",
    },
    data: {
      type: "string",
    },
    endTime: {
      type: "integer",
    },
    errorCode: {
      type: "string",
    },
    errorKey: {
      type: "string",
    },
    failureReason: {
      type: "string",
    },
    id: {
      type: "string",
    },
    instanceTenantId: {
      type: "string",
    },
    isError: {
      type: "boolean",
    },
    lastUpdate: {
      type: "integer",
    },
    operationIdList: {
      type: "object",
    },
    parentId: {
      type: "string",
    },
    progress: {
      type: "string",
    },
    rootId: {
      type: "string",
    },
    serviceType: {
      type: "string",
    },
    startTime: {
      type: "integer",
    },
    username: {
      type: "string",
    },
    version: {
      type: "integer",
    },
  },
  required: [],
};

export const getTaskOutputSchema = {
  type: "object" as const,
  properties: {
    response: catalystCenterTaskSchema,
    version: {
      type: "string",
    },
  },
  required: [],
};

export const getTaskTreeOutputSchema = {
  type: "object" as const,
  properties: {
    response: {
      type: "array",
      items: catalystCenterTaskSchema,
    },
    version: {
      type: "string",
    },
  },
  required: [],
};

export const getExecutionStatusOutputSchema = {
  type: "object" as const,
  properties: {
    bapiKey: {
      type: "string",
    },
    bapiName: {
      type: "string",
    },
    bapiExecutionId: {
      type: "string",
    },
    startTime: {
      type: "string",
    },
    startTimeEpoch: {
      type: "integer",
    },
    endTime: {
      type: "string",
    },
    endTimeEpoch: {
      type: "integer",
    },
    timeDuration: {
      type: "integer",
    },
    status: {
      type: "string",
      enum: ["SUCCESS", "FAILURE", "IN_PROGRESS", "PENDING_FOR_EXECUTION"],
    },
    bapiSyncResponse: {
      type: "string",
    },
    bapiSyncResponseJson: {
      type: "object",
    },
    runtimeInstanceId: {
      type: "string",
    },
    bapiError: {
      type: "string",
    },
  },
  required: [
    "bapiKey",
    "bapiName",
    "bapiExecutionId",
    "startTime",
    "startTimeEpoch",
    "endTime",
    "endTimeEpoch",
    "timeDuration",
    "status",
    "runtimeInstanceId",
  ],
};
