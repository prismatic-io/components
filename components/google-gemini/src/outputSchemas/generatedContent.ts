import { generateContentResponseSchema } from "./shared";

export const generateTextOutputSchema = generateContentResponseSchema;

const imageSchema = {
  type: "object" as const,
  properties: {
    imageBytes: { type: "string" },
    mimeType: { type: "string" },
  },
};

const videoSchema = {
  type: "object" as const,
  properties: {
    uri: { type: "string" },
    videoBytes: { type: "string" },
    mimeType: { type: "string" },
  },
};

export const generateImageOutputSchema = {
  type: "object" as const,
  properties: {
    generatedImages: {
      type: "array",
      items: {
        type: "object",
        properties: {
          image: imageSchema,
          raiFilteredReason: { type: "string" },
        },
      },
    },
  },
};

export const generateVideoOutputSchema = {
  type: "object" as const,
  properties: {
    name: { type: "string" },
    done: { type: "boolean" },
    metadata: { type: "object" },
    error: { type: "object" },
    response: {
      type: "object",
      properties: {
        generatedVideos: {
          type: "array",
          items: {
            type: "object",
            properties: { video: videoSchema },
          },
        },
        raiMediaFilteredCount: { type: "integer" },
        raiMediaFilteredReasons: { type: "array", items: { type: "string" } },
      },
    },
  },
};
