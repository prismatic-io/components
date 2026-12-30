const modalityTokenCountSchema = {
  type: "object" as const,
  properties: {
    modality: { type: "string" },
    tokenCount: { type: "integer" },
  },
};

const safetyRatingSchema = {
  type: "object" as const,
  properties: {
    category: { type: "string" },
    probability: { type: "string" },
    blocked: { type: "boolean" },
  },
};

const partSchema = {
  type: "object" as const,
  properties: {
    text: { type: "string" },
    thought: { type: "boolean" },
    thoughtSignature: { type: "string" },
    inlineData: {
      type: "object",
      properties: {
        mimeType: { type: "string" },
        data: { type: "string" },
      },
    },
    fileData: {
      type: "object",
      properties: {
        fileUri: { type: "string" },
        mimeType: { type: "string" },
      },
    },
    functionCall: {
      type: "object",
      properties: {
        id: { type: "string" },
        name: { type: "string" },
        args: { type: "object" },
      },
    },
    executableCode: {
      type: "object",
      properties: {
        language: { type: "string" },
        code: { type: "string" },
      },
    },
    codeExecutionResult: {
      type: "object",
      properties: {
        outcome: { type: "string" },
        output: { type: "string" },
      },
    },
  },
};

const candidateSchema = {
  type: "object" as const,
  properties: {
    index: { type: "integer" },
    content: {
      type: "object",
      properties: {
        role: { type: "string" },
        parts: { type: "array", items: partSchema },
      },
    },
    finishReason: { type: "string" },
    finishMessage: { type: "string" },
    safetyRatings: { type: "array", items: safetyRatingSchema },
    tokenCount: { type: "integer" },
    avgLogprobs: { type: "number" },
  },
};

export const generateContentResponseSchema = {
  type: "object" as const,
  properties: {
    candidates: { type: "array", items: candidateSchema },
    promptFeedback: {
      type: "object",
      properties: {
        blockReason: { type: "string" },
        safetyRatings: { type: "array", items: safetyRatingSchema },
      },
    },
    usageMetadata: {
      type: "object",
      properties: {
        promptTokenCount: { type: "integer" },
        cachedContentTokenCount: { type: "integer" },
        candidatesTokenCount: { type: "integer" },
        toolUsePromptTokenCount: { type: "integer" },
        thoughtsTokenCount: { type: "integer" },
        totalTokenCount: { type: "integer" },
        promptTokensDetails: { type: "array", items: modalityTokenCountSchema },
        cacheTokensDetails: { type: "array", items: modalityTokenCountSchema },
        candidatesTokensDetails: {
          type: "array",
          items: modalityTokenCountSchema,
        },
        toolUsePromptTokensDetails: {
          type: "array",
          items: modalityTokenCountSchema,
        },
      },
    },
    modelVersion: { type: "string" },
    responseId: { type: "string" },
  },
};

export const fileSchema = {
  type: "object" as const,
  properties: {
    name: { type: "string" },
    displayName: { type: "string" },
    mimeType: { type: "string" },
    sizeBytes: { type: "string" },
    createTime: { type: "string" },
    updateTime: { type: "string" },
    expirationTime: { type: "string" },
    sha256Hash: { type: "string" },
    uri: { type: "string" },
    downloadUri: { type: "string" },
    state: {
      type: "string",
      enum: ["STATE_UNSPECIFIED", "PROCESSING", "ACTIVE", "FAILED"],
    },
    source: {
      type: "string",
      enum: ["SOURCE_UNSPECIFIED", "UPLOADED", "GENERATED", "REGISTERED"],
    },
    error: {
      type: "object",
      properties: {
        code: { type: "integer" },
        message: { type: "string" },
        details: { type: "array", items: { type: "object" } },
      },
    },
    videoMetadata: {
      type: "object",
      properties: {
        videoDuration: { type: "string" },
      },
    },
  },
};

export const modelSchema = {
  type: "object" as const,
  additionalProperties: true,
  required: [],
  properties: {
    name: { type: "string" },
    version: { type: "string" },
    displayName: { type: "string" },
    description: { type: "string" },
    inputTokenLimit: { type: "integer" },
    outputTokenLimit: { type: "integer" },
    supportedActions: { type: "array", items: { type: "string" } },
    temperature: { type: "number" },
    maxTemperature: { type: "number" },
    topP: { type: "number" },
    topK: { type: "integer" },
    thinking: { type: "boolean" },
  },
};
