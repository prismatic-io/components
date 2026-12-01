import {
  assetItemsSchema,
  customMetadataPropertySchema,
  folderItemsSchema,
  licenseSchema,
  rgbaColorSchema,
  userSchema,
} from "./shared";

export const createCollectionOutputSchema = {
  type: "object" as const,
  properties: {
    createCollection: {
      type: ["object", "null"],
      properties: {
        collection: {
          type: "object" as const,
          properties: {
            id: { type: "string" },
          },
          required: ["id"],
        },
      },
      required: ["collection"],
    },
  },
  required: ["createCollection"],
};

export const deleteCollectionOutputSchema = {
  type: "object" as const,
  properties: {
    deleteCollection: {
      type: ["object", "null"],
      properties: {
        id: { type: "string" },
      },
      required: ["id"],
    },
  },
  required: ["deleteCollection"],
};

export const getLibraryOutputSchema = {
  type: "object" as const,
  properties: {
    library: {
      type: ["object", "null"],
      properties: {
        __typename: {
          type: "string",
          enum: [
            "MediaLibrary",
            "DocumentLibrary",
            "LogoLibrary",
            "IconLibrary",
          ],
        },
        color: { ...rgbaColorSchema, type: ["object", "null"] },
        customMetadataProperties: {
          type: "array" as const,
          items: customMetadataPropertySchema,
        },
        id: { type: "string" },
        licenses: {
          type: ["array", "null"],
          items: { ...licenseSchema, type: ["object", "null"] },
        },
        name: { type: "string" },
      },
      required: [
        "__typename",
        "color",
        "customMetadataProperties",
        "id",
        "licenses",
        "name",
      ],
    },
  },
  required: ["library"],
};

export const listLibraryAssetsOutputSchema = {
  type: "object" as const,
  properties: {
    library: {
      type: ["object", "null"],
      properties: {
        assets: assetItemsSchema,
        id: { type: "string" },
        name: { type: "string" },
      },
      required: ["assets", "id", "name"],
    },
  },
  required: ["library"],
};

export const listLibraryCollaboratorsOutputSchema = {
  type: "object" as const,
  properties: {
    library: {
      type: ["object", "null"],
      properties: {
        collaborators: {
          type: ["object", "null"],
          properties: {
            users: {
              type: "object" as const,
              properties: {
                hasNextPage: { type: "boolean" },
                items: {
                  type: "array" as const,
                  items: { ...userSchema, type: ["object", "null"] },
                },
                limit: { type: "integer" },
                page: { type: "integer" },
                total: { type: "integer" },
              },
              required: ["hasNextPage", "items", "limit", "page", "total"],
            },
          },
          required: ["users"],
        },
        id: { type: "string" },
        name: { type: "string" },
      },
      required: ["collaborators", "id", "name"],
    },
  },
  required: ["library"],
};

export const listLibraryCollectionsOutputSchema = {
  type: "object" as const,
  properties: {
    library: {
      type: ["object", "null"],
      properties: {
        collections: {
          type: "object" as const,
          properties: {
            hasNextPage: { type: "boolean" },
            items: {
              type: ["array", "null"],
              items: {
                type: ["object", "null"],
                properties: {
                  assets: {
                    type: "object" as const,
                    properties: {
                      hasNextPage: { type: "boolean" },
                      items: {
                        type: ["array", "null"],
                        items: {
                          type: ["object", "null"],
                          properties: {
                            id: { type: "string" },
                          },
                          required: ["id"],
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
                  id: { type: "string" },
                  name: { type: "string" },
                },
                required: ["assets", "id", "name"],
              },
            },
            limit: { type: "integer" },
            page: { type: "integer" },
            total: { type: "integer" },
          },
          required: ["hasNextPage", "items", "limit", "page", "total"],
        },
        id: { type: "string" },
        name: { type: "string" },
      },
      required: ["collections", "id", "name"],
    },
  },
  required: ["library"],
};

export const listLibraryFoldersOutputSchema = {
  type: "object" as const,
  properties: {
    library: {
      type: ["object", "null"],
      properties: {
        browse: {
          type: "object" as const,
          properties: {
            folders: folderItemsSchema,
          },
          required: ["folders"],
        },
        id: { type: "string" },
        name: { type: "string" },
      },
      required: ["browse", "id", "name"],
    },
  },
  required: ["library"],
};

export const updateCollectionOutputSchema = {
  type: "object" as const,
  properties: {
    updateCollection: {
      type: ["object", "null"],
      properties: {
        collection: {
          type: "object" as const,
          properties: {
            id: { type: "string" },
          },
          required: ["id"],
        },
      },
      required: ["collection"],
    },
  },
  required: ["updateCollection"],
};
