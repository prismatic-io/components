import { outputSchema } from "@prismatic-io/spectral";

export const summarizeTextOutputSchema = outputSchema({
  type: "actionOutput" as const,
  schema: {
    type: "object" as const,
    properties: {
      data: {
        type: "array" as const,
        items: {
          type: "object" as const,
          properties: {
            index: { type: "integer" as const },
            message: {
              type: "object" as const,
              properties: {
                role: { type: "string" as const },
                content: { type: "string" as const },
              },
            },
            finish_reason: { type: "string" as const },
            logprobs: {},
          },
        },
      },
    },
  },
});
