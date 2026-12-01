import {
  bodyRepresentationSchema,
  labelSchema,
  operationSchema,
  optionalFieldCollectionSchema,
} from "./common";

const spaceDescriptionSchema = {
  type: "object" as const,
  properties: {
    plain: bodyRepresentationSchema,
    view: bodyRepresentationSchema,
  },
};

const spaceIconSchema = {
  type: ["object", "null"],
  properties: {
    path: { type: "string" },
    apiDownloadLink: { type: "string" },
  },
};

export const spaceSingleSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    key: { type: "string" },
    name: { type: "string" },
    type: {
      type: "string",
      enum: [
        "global",
        "collaboration",
        "knowledge_base",
        "personal",
        "system",
        "onboarding",
        "xflow_sample_space",
      ],
    },
    status: {
      type: "string",
      enum: ["current", "archived", "trashed"],
    },
    authorId: { type: "string" },
    spaceOwnerId: { type: ["string", "null"] },
    createdAt: { type: "string", format: "date-time" },
    homepageId: { type: ["string", "null"] },
    description: spaceDescriptionSchema,
    icon: spaceIconSchema,
    labels: optionalFieldCollectionSchema(labelSchema),
    properties: optionalFieldCollectionSchema({
      type: "object" as const,
      properties: {
        id: { type: "string" },
        key: { type: "string" },
        value: {},
        createdAt: { type: "string", format: "date-time" },
        createdBy: { type: "string" },
        version: {
          type: "object" as const,
          properties: {
            createdAt: { type: "string", format: "date-time" },
            createdBy: { type: "string" },
            message: { type: "string" },
            number: { type: "integer" },
          },
        },
      },
    }),
    operations: optionalFieldCollectionSchema(operationSchema),
    permissions: optionalFieldCollectionSchema({
      type: "object" as const,
      properties: {
        id: { type: "string" },
        principal: {
          type: "object" as const,
          properties: {
            type: { type: "string", enum: ["user", "group", "role"] },
            id: { type: "string" },
          },
        },
        operation: {
          type: "object" as const,
          properties: {
            key: {
              type: "string",
              enum: [
                "use",
                "create",
                "read",
                "update",
                "delete",
                "copy",
                "move",
                "export",
                "purge",
                "purge_version",
                "administer",
                "restore",
                "create_space",
                "restrict_content",
                "archive",
              ],
            },
            targetType: {
              type: "string",
              enum: [
                "page",
                "blogpost",
                "comment",
                "attachment",
                "whiteboard",
                "database",
                "embed",
                "folder",
                "space",
                "application",
                "userProfile",
              ],
            },
          },
        },
      },
    }),
    _links: {
      type: "object" as const,
      properties: {
        webui: { type: "string" },
        base: { type: "string" },
      },
    },
  },
  required: ["id", "key", "name", "type", "status", "authorId", "createdAt"],
};

export const spaceBulkSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    key: { type: "string" },
    name: { type: "string" },
    type: {
      type: "string",
      enum: [
        "global",
        "collaboration",
        "knowledge_base",
        "personal",
        "system",
        "onboarding",
        "xflow_sample_space",
      ],
    },
    status: {
      type: "string",
      enum: ["current", "archived", "trashed"],
    },
    authorId: { type: "string" },
    spaceOwnerId: { type: ["string", "null"] },
    createdAt: { type: "string", format: "date-time" },
    homepageId: { type: ["string", "null"] },
    currentActiveAlias: { type: "string" },
    description: spaceDescriptionSchema,
    icon: spaceIconSchema,
    _links: {
      type: "object" as const,
      properties: {
        webui: { type: "string" },
        base: { type: "string" },
      },
    },
  },
  required: ["id", "key", "name", "type", "status", "authorId", "createdAt"],
};

export const listSpacesOutputSchema = {
  type: "object" as const,
  properties: {
    results: { type: "array", items: spaceBulkSchema },
    _links: {
      type: "object" as const,
      properties: {
        next: { type: "string" },
        base: { type: "string" },
      },
    },
  },
  required: ["results"],
};
