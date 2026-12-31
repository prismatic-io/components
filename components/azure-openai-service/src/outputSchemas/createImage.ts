import { outputSchema } from "@prismatic-io/spectral";

export const createImageOutputSchema = outputSchema({
  type: "actionOutput" as const,
  schema: {
    type: "object" as const,
    properties: {
      data: {
        type: "array" as const,
        items: {
          type: "object" as const,
          properties: {
            url: { type: "string" as const },
            b64_json: { type: "string" as const },
            revised_prompt: { type: "string" as const },
          },
        },
      },
    },
  },
});
