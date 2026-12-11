import { taskReferenceSchema } from "./common";

export const listLegalCommandsOutputSchema = {
  type: "object" as const,
  properties: {
    response: {
      type: "array",
      items: {
        type: "string",
      },
    },
    version: {
      type: "string",
    },
  },
  required: [],
};

export const runReadOnlyCommandsOutputSchema = {
  type: "object" as const,
  properties: {
    response: taskReferenceSchema,
    version: {
      type: "string",
    },
  },
  required: [],
};
