import { assetItemsSchema, assetSchema, userSchema } from "./shared";

export const createAssetOutputSchema = {
  type: "object" as const,
  properties: {
    createAsset: {
      type: ["object", "null"],
      properties: {
        job: {
          type: "object" as const,
          properties: {
            assetId: { type: "string" },
          },
          required: ["assetId"],
        },
      },
      required: ["job"],
    },
  },
  required: ["createAsset"],
};

export const createAttachmentOutputSchema = {
  type: "object" as const,
  properties: {
    createAttachment: {
      type: ["object", "null"],
      properties: {
        job: {
          type: "object" as const,
          properties: {
            attachmentId: { type: "string" },
          },
          required: ["attachmentId"],
        },
      },
      required: ["job"],
    },
  },
  required: ["createAttachment"],
};

export const deleteAssetOutputSchema = {
  type: "object" as const,
  properties: {
    deleteAsset: {
      type: ["object", "null"],
      properties: {
        id: { type: "string" },
      },
      required: ["id"],
    },
  },
  required: ["deleteAsset"],
};

export const deleteAttachmentOutputSchema = {
  type: "object" as const,
  properties: {
    deleteAttachment: {
      type: ["object", "null"],
      properties: {
        id: { type: "string" },
      },
      required: ["id"],
    },
  },
  required: ["deleteAttachment"],
};

export const getAssetOutputSchema = {
  type: "object" as const,
  properties: {
    asset: { ...assetSchema, type: ["object", "null"] },
  },
  required: ["asset"],
};

export const getAssetsByIdsOutputSchema = {
  type: "object" as const,
  properties: {
    assets: {
      type: ["array", "null"],
      items: { ...assetSchema, type: ["object", "null"] },
    },
  },
  required: ["assets"],
};

export const listAssetCommentsOutputSchema = {
  type: "object" as const,
  properties: {
    asset: {
      type: ["object", "null"],
      properties: {
        comments: {
          type: ["object", "null"],
          properties: {
            hasNextPage: { type: "boolean" },
            items: {
              type: ["array", "null"],
              items: {
                type: ["object", "null"],
                properties: {
                  content: { type: "string" },
                  createdAt: { type: "string", format: "date-time" },
                  creator: userSchema,
                  id: { type: "string" },
                  isResolved: { type: "boolean" },
                  marking: {
                    type: ["object", "null"],
                    properties: {
                      dimensions: {
                        type: ["object", "null"],
                        properties: {
                          height: {
                            type: ["number", "null"],
                            minimum: 0,
                            maximum: 1,
                          },
                          width: {
                            type: ["number", "null"],
                            minimum: 0,
                            maximum: 1,
                          },
                        },
                        required: ["height", "width"],
                      },
                      page: { type: ["integer", "null"] },
                      position: {
                        type: "object" as const,
                        properties: {
                          x: { type: "number", minimum: 0, maximum: 1 },
                          y: { type: "number", minimum: 0, maximum: 1 },
                        },
                        required: ["x", "y"],
                      },
                      timeframe: {
                        type: ["object", "null"],
                        properties: {
                          end: {
                            type: ["number", "null"],
                            minimum: 0,
                            maximum: 1,
                          },
                          start: {
                            type: ["number", "null"],
                            minimum: 0,
                            maximum: 1,
                          },
                        },
                        required: ["end", "start"],
                      },
                    },
                    required: ["dimensions", "position"],
                  },
                  mentionedUsers: {
                    type: "array" as const,
                    items: { ...userSchema, type: ["object", "null"] },
                  },
                  modifiedAt: { type: ["string", "null"], format: "date-time" },
                  modifier: { ...userSchema, type: ["object", "null"] },
                  replies: {
                    type: "object" as const,
                    properties: {
                      hasNextPage: { type: "boolean" },
                      items: {
                        type: ["array", "null"],
                        items: {
                          type: ["object", "null"],
                          properties: {
                            content: { type: "string" },
                            createdAt: { type: "string", format: "date-time" },
                            creator: userSchema,
                            id: { type: "string" },
                            mentionedUsers: {
                              type: "array" as const,
                              items: {
                                type: ["object", "null"],
                                properties: {
                                  email: { type: "string", format: "email" },
                                },
                                required: ["email"],
                              },
                            },
                            modifiedAt: {
                              type: ["string", "null"],
                              format: "date-time",
                            },
                            modifier: {
                              ...userSchema,
                              type: ["object", "null"],
                            },
                          },
                          required: [
                            "content",
                            "createdAt",
                            "creator",
                            "id",
                            "mentionedUsers",
                            "modifiedAt",
                            "modifier",
                          ],
                        },
                      },
                      limit: { type: "integer" },
                      page: { type: "integer" },
                      total: { type: "integer" },
                    },
                    required: [
                      "hasNextPage",
                      "items",
                      "limit",
                      "page",
                      "total",
                    ],
                  },
                },
                required: [
                  "content",
                  "createdAt",
                  "creator",
                  "id",
                  "isResolved",
                  "marking",
                  "mentionedUsers",
                  "modifiedAt",
                  "modifier",
                  "replies",
                ],
              },
            },
            limit: { type: "integer" },
            page: { type: "integer" },
            total: { type: "integer" },
          },
          required: ["hasNextPage", "items", "limit", "page", "total"],
        },
        externalId: { type: ["string", "null"] },
        id: { type: "string" },
      },
      required: ["comments", "externalId", "id"],
    },
  },
  required: ["asset"],
};

export const listRelatedAssetsOutputSchema = {
  type: "object" as const,
  properties: {
    asset: {
      type: ["object", "null"],
      properties: {
        externalId: { type: ["string", "null"] },
        id: { type: "string" },
        relatedAssets: assetItemsSchema,
      },
      required: ["externalId", "id", "relatedAssets"],
    },
  },
  required: ["asset"],
};

export const moveAssetsOutputSchema = {
  type: "object" as const,
  properties: {
    moveAssets: {
      type: ["object", "null"],
      properties: {
        assets: {
          type: ["array", "null"],
          items: {
            type: "object" as const,
            properties: {
              id: { type: "string" },
            },
            required: ["id"],
          },
        },
      },
      required: ["assets"],
    },
  },
  required: ["moveAssets"],
};

export const updateAssetOutputSchema = {
  type: "object" as const,
  properties: {
    updateAsset: {
      type: ["object", "null"],
      properties: {
        asset: {
          type: ["object", "null"],
          properties: {
            id: { type: "string" },
          },
          required: ["id"],
        },
      },
      required: ["asset"],
    },
  },
  required: ["updateAsset"],
};

export const uploadFileOutputSchema = {
  type: "object" as const,
  properties: {
    uploadFile: {
      type: ["object", "null"],
      properties: {
        id: { type: "string" },
        urls: {
          type: "array" as const,
          items: { type: ["string", "null"], format: "uri" },
        },
      },
      required: ["id", "urls"],
    },
  },
  required: ["uploadFile"],
};
