import { sdServiceDeskDtoSchema } from "./shared/serviceDeskModels";

export const listServiceDesksOutputSchema = {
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
    values: { type: "array", items: sdServiceDeskDtoSchema },
  },
};

export const getServiceDeskOutputSchema = sdServiceDeskDtoSchema;
