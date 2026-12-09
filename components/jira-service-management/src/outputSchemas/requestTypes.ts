import { sdRequestTypeDtoSchema } from "./shared/serviceDeskModels";

export const listRequestTypesOutputSchema = {
  type: "object" as const,
  properties: {
    _expands: { type: "array", items: { type: "string" } },
    _links: {
      type: "object",
      properties: {
        base: { type: "string", format: "uri" },
        context: { type: "string" },
        next: { type: "string", format: "uri" },
        prev: { type: "string", format: "uri" },
        self: { type: "string", format: "uri" },
      },
    },
    isLastPage: { type: "boolean" },
    limit: { type: "integer" },
    size: { type: "integer" },
    start: { type: "integer" },
    values: { type: "array", items: sdRequestTypeDtoSchema },
  },
};

export const getRequestTypeOutputSchema = sdRequestTypeDtoSchema;
