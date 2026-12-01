export const userSchema = {
  type: "object" as const,
  properties: {
    email: { type: "string", format: "email" },
    id: { type: "string" },
    name: { type: ["string", "null"] },
  },
  required: ["email", "id", "name"],
};

export const customMetadataSchema = {
  type: "object" as const,
  properties: {
    property: {
      type: "object" as const,
      properties: {
        createdAt: { type: "string", format: "date-time" },
        creator: userSchema,
        defaultValue: {
          type: ["string", "number", "boolean", "object", "array", "null"],
        },
        helpText: { type: ["string", "null"] },
        id: { type: "string" },
        isRequired: { type: "boolean" },
        modifiedAt: { type: ["string", "null"], format: "date-time" },
        modifier: { ...userSchema, type: ["object", "null"] },
        name: { type: "string" },
        type: {
          type: "object" as const,
          properties: {
            name: { type: "string" },
          },
          required: ["name"],
        },
      },
      required: [
        "createdAt",
        "creator",
        "defaultValue",
        "helpText",
        "id",
        "isRequired",
        "modifiedAt",
        "modifier",
        "name",
        "type",
      ],
    },
    value: { type: ["string", "number", "boolean", "object", "array", "null"] },
    values: {
      type: "array" as const,
      items: {
        type: ["string", "number", "boolean", "object", "array", "null"],
      },
    },
  },
  required: ["property"],
};

export const licenseSchema = {
  type: "object" as const,
  properties: {
    addByDefault: { type: "boolean" },
    id: { type: "string" },
    license: { type: "string" },
    requireConsensus: { type: "boolean" },
    title: { type: "string" },
  },
  required: ["addByDefault", "id", "license", "requireConsensus", "title"],
};

export const assetSchema = {
  type: "object" as const,
  properties: {
    attachments: {
      type: ["array", "null"],
      items: {
        type: ["object", "null"],
        properties: {
          createdAt: { type: "string", format: "date-time" },
          creator: userSchema,
          downloadUrl: { type: ["string", "null"], format: "uri" },
          extension: { type: ["string", "null"] },
          externalId: { type: ["string", "null"] },
          filename: { type: ["string", "null"] },
          id: { type: "string" },
          modifiedAt: { type: ["string", "null"], format: "date-time" },
          modifier: { ...userSchema, type: ["object", "null"] },
          name: { type: ["string", "null"] },
          size: { type: ["integer", "string", "null"] },
          type: { type: ["string", "null"] },
        },
        required: [
          "createdAt",
          "creator",
          "downloadUrl",
          "extension",
          "externalId",
          "filename",
          "id",
          "modifiedAt",
          "modifier",
          "name",
          "size",
          "type",
        ],
      },
    },
    comments: {
      type: ["object", "null"],
      properties: {
        total: { type: "integer" },
      },
      required: ["total"],
    },
    copyright: {
      type: ["object", "null"],
      properties: {
        notice: { type: ["string", "null"] },
        status: { type: "string", enum: ["UNKNOWN", "COPYRIGHTED", "PUBLIC"] },
      },
      required: ["notice", "status"],
    },
    createdAt: { type: "string", format: "date-time" },
    creator: userSchema,
    customMetadata: {
      type: "array" as const,
      items: customMetadataSchema,
    },
    description: { type: ["string", "null"] },
    expiresAt: { type: ["string", "null"], format: "date-time" },
    externalId: { type: ["string", "null"] },
    id: { type: "string" },
    licenses: {
      type: ["array", "null"],
      items: { ...licenseSchema, type: ["object", "null"] },
    },
    location: {
      type: "object" as const,
      properties: {
        brand: {
          type: ["object", "null"],
          properties: {
            id: { type: "string" },
            name: { type: "string" },
          },
          required: ["id", "name"],
        },
        folder: {
          type: ["object", "null"],
          properties: {
            id: { type: "string" },
            name: { type: "string" },
          },
          required: ["id", "name"],
        },
        library: {
          type: ["object", "null"],
          properties: {
            id: { type: "string" },
            name: { type: ["string", "null"] },
          },
          required: ["id", "name"],
        },
        workspaceProject: {
          type: ["object", "null"],
          properties: {
            id: { type: "string" },
            name: { type: ["string", "null"] },
          },
          required: ["id", "name"],
        },
      },
      required: ["brand", "folder", "library", "workspaceProject"],
    },
    modifiedAt: { type: ["string", "null"], format: "date-time" },
    modifier: { ...userSchema, type: ["object", "null"] },
    relatedAssets: {
      type: "object" as const,
      properties: {
        total: { type: "integer" },
      },
      required: ["total"],
    },
    status: {
      type: "string",
      enum: ["FINISHED", "PROCESSING", "PROCESSING_FAILED"],
    },
    tags: {
      type: ["array", "null"],
      items: {
        type: ["object", "null"],
        properties: {
          source: { type: ["string", "null"], enum: ["MANUAL", "AUTO", null] },
          value: { type: "string" },
        },
        required: ["source", "value"],
      },
    },
    title: { type: "string" },
  },
  required: [
    "attachments",
    "comments",
    "copyright",
    "createdAt",
    "creator",
    "customMetadata",
    "description",
    "expiresAt",
    "externalId",
    "id",
    "licenses",
    "location",
    "modifiedAt",
    "modifier",
    "relatedAssets",
    "status",
    "tags",
    "title",
  ],
};

export const assetItemsSchema = {
  type: "object" as const,
  properties: {
    hasNextPage: { type: "boolean" },
    items: {
      type: ["array", "null"],
      items: { ...assetSchema, type: ["object", "null"] },
    },
    limit: { type: "integer" },
    page: { type: "integer" },
    total: { type: "integer" },
  },
  required: ["hasNextPage", "items", "limit", "page", "total"],
};

export const customMetadataPropertySchema = {
  type: "object" as const,
  properties: {
    createdAt: { type: "string", format: "date-time" },
    creator: userSchema,
    defaultValue: {
      type: ["string", "number", "boolean", "object", "array", "null"],
    },
    id: { type: "string" },
    isRequired: { type: "boolean" },
    modifiedAt: { type: ["string", "null"], format: "date-time" },
    modifier: { ...userSchema, type: ["object", "null"] },
    name: { type: "string" },
    type: {
      type: "object" as const,
      properties: {
        name: { type: "string" },
      },
      required: ["name"],
    },
  },
  required: [
    "createdAt",
    "creator",
    "defaultValue",
    "id",
    "isRequired",
    "modifiedAt",
    "modifier",
    "name",
    "type",
  ],
};

export const rgbaColorSchema = {
  type: "object" as const,
  properties: {
    alpha: { type: "number", minimum: 0, maximum: 1 },
    blue: { type: "integer", minimum: 0, maximum: 255 },
    green: { type: "integer", minimum: 0, maximum: 255 },
    red: { type: "integer", minimum: 0, maximum: 255 },
  },
  required: ["alpha", "blue", "green", "red"],
};

export const brandSchema = {
  type: "object" as const,
  properties: {
    avatar: { type: ["string", "null"], format: "uri" },
    customMetadataProperties: {
      type: "array" as const,
      items: customMetadataPropertySchema,
    },
    id: { type: "string" },
    name: { type: "string" },
    rgbaColor: { ...rgbaColorSchema, type: ["object", "null"] },
    slug: { type: ["string", "null"] },
  },
  required: [
    "avatar",
    "customMetadataProperties",
    "id",
    "name",
    "rgbaColor",
    "slug",
  ],
};

export const folderItemsSchema = {
  type: "object" as const,
  properties: {
    hasNextPage: { type: "boolean" },
    items: {
      type: ["array", "null"],
      items: {
        type: ["object", "null"],
        properties: {
          breadcrumbs: {
            type: "array" as const,
            items: {
              type: "object" as const,
              properties: {
                id: { type: ["string", "null"] },
                name: { type: ["string", "null"] },
              },
              required: ["id", "name"],
            },
          },
          createdAt: { type: "string", format: "date-time" },
          creator: userSchema,
          folders: {
            type: "object" as const,
            properties: {
              total: { type: "integer" },
            },
            required: ["total"],
          },
          id: { type: "string" },
          modifiedAt: { type: ["string", "null"], format: "date-time" },
          modifier: { ...userSchema, type: ["object", "null"] },
          name: { type: "string" },
        },
        required: [
          "breadcrumbs",
          "createdAt",
          "creator",
          "folders",
          "id",
          "modifiedAt",
          "modifier",
          "name",
        ],
      },
    },
    limit: { type: "integer" },
    page: { type: "integer" },
    total: { type: "integer" },
  },
  required: ["hasNextPage", "items", "limit", "page", "total"],
};

export const userWithAvatarSchema = {
  type: "object" as const,
  properties: {
    avatar: { type: ["string", "null"], format: "uri" },
    email: { type: "string", format: "email" },
    id: { type: "string" },
    name: { type: ["string", "null"] },
  },
  required: ["avatar", "email", "id", "name"],
};

export const userItemsSchema = {
  type: "object" as const,
  properties: {
    hasNextPage: { type: "boolean" },
    items: {
      type: ["array", "null"],
      items: { ...userWithAvatarSchema, type: ["object", "null"] },
    },
    limit: { type: "integer" },
    page: { type: "integer" },
    total: { type: "integer" },
  },
  required: ["hasNextPage", "items", "limit", "page", "total"],
};
