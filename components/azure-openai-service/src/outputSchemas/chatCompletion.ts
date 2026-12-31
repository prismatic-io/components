import { outputSchema } from "@prismatic-io/spectral";

export const chatCompletionOutputSchema = outputSchema({
  type: "actionOutput" as const,
  schema: {
    type: "object" as const,
    properties: {
      data: {
        type: "object" as const,
        properties: {
          id: { type: "string" as const },
          object: { type: "string" as const },
          created: { type: "integer" as const },
          model: { type: "string" as const },
          choices: {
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
          usage: {
            type: "object" as const,
            properties: {
              prompt_tokens: { type: "integer" as const },
              completion_tokens: { type: "integer" as const },
              total_tokens: { type: "integer" as const },
            },
          },
          system_fingerprint: { type: "string" as const },
        },
      },
    },
  },
});
