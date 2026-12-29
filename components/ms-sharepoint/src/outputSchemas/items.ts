import { driveItemSchema } from "./common";

export const listItemsOutputSchema = {
  type: "object" as const,
  properties: {
    "@odata.context": { type: "string" },
    value: { type: "array", items: driveItemSchema },
    "@odata.nextLink": { type: "string" },
  },
  required: ["value"],
};

export const checkItemExistsOutputSchema = {
  type: "object" as const,
  properties: {
    exists: { type: "boolean" },
    message: { type: "string" },
    item: driveItemSchema,
  },
  required: ["exists", "message"],
};

export const searchItemsOutputSchema = {
  type: "object" as const,
  additionalProperties: { type: "array", items: driveItemSchema },
};

export const searchItemsByDriveOutputSchema = {
  type: "array" as const,
  items: {
    type: "object",
    properties: {
      driveId: { type: "string" },
      driveName: { type: "string" },
      items: { type: "array", items: driveItemSchema },
    },
    required: ["driveId", "driveName", "items"],
  },
};

export const searchFilesMicrosoftSearchOutputSchema = {
  type: "object" as const,
  properties: {
    hits: {
      type: "array",
      items: {
        type: "object",
        properties: {
          hitId: { type: "string" },
          rank: { type: "integer" },
          summary: { type: "string" },
          contentSource: { type: "string" },
          isCollapsed: { type: "boolean" },
          resultTemplateId: { type: "string" },
          resource: {
            ...driveItemSchema,
            properties: { "@odata.type": { type: "string" }, ...driveItemSchema.properties },
            required: [],
            additionalProperties: true,
          },
        },
        required: ["hitId"],
      },
    },
    total: { type: "integer" },
    moreResultsAvailable: { type: "boolean" },
  },
  required: ["hits", "total", "moreResultsAvailable"],
};
