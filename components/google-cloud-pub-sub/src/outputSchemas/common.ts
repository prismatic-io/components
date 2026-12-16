export const stringMapSchema = {
  type: "object" as const,
  additionalProperties: { type: "string" },
};

export const messageTransformSchema = {
  type: "object" as const,
  properties: {
    javascriptUdf: {
      type: "object",
      properties: {
        code: { type: "string" },
        functionName: { type: "string" },
      },
      required: ["code", "functionName"],
    },
    aiInference: {
      type: "object",
      properties: {
        endpoint: { type: "string" },
        unstructuredInference: {
          type: "object",
          properties: {
            parameters: { type: "object", additionalProperties: true },
          },
          required: [],
        },
        serviceAccountEmail: { type: "string" },
      },
      required: ["endpoint"],
    },
    compression: {
      type: "object",
      properties: {
        compressionMode: {
          type: "string",
          enum: ["COMPRESSION_MODE_UNSPECIFIED", "COMPRESS", "DECOMPRESS"],
        },
        compressionAlgorithm: {
          type: "string",
          enum: ["COMPRESSION_ALGORITHM_UNSPECIFIED", "ZLIB", "ZSTD"],
        },
      },
      required: ["compressionMode", "compressionAlgorithm"],
    },
    enabled: { type: "boolean" },
    disabled: { type: "boolean" },
  },
  required: [],
};

export const emptyResponseSchema = {
  type: "object" as const,
  properties: {},
  required: [],
};
