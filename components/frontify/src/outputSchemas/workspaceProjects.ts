import {
  assetItemsSchema,
  customMetadataSchema,
  folderItemsSchema,
  licenseSchema,
  rgbaColorSchema,
  userSchema,
} from "./shared";

export const getWorkspaceProjectOutputSchema = {
  type: "object" as const,
  properties: {
    workspaceProject: {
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
                  type: ["array", "null"],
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
        color: { ...rgbaColorSchema, type: ["object", "null"] },
        customMetadata: {
          type: "array" as const,
          items: customMetadataSchema,
        },
        id: { type: "string" },
        licenses: {
          type: ["array", "null"],
          items: { ...licenseSchema, type: ["object", "null"] },
        },
        name: { type: "string" },
      },
      required: [
        "collaborators",
        "color",
        "customMetadata",
        "id",
        "licenses",
        "name",
      ],
    },
  },
  required: ["workspaceProject"],
};

export const listWorkspaceProjectAssetsOutputSchema = {
  type: "object" as const,
  properties: {
    workspaceProject: {
      type: ["object", "null"],
      properties: {
        assets: assetItemsSchema,
        id: { type: "string" },
        name: { type: "string" },
      },
      required: ["assets", "id", "name"],
    },
  },
  required: ["workspaceProject"],
};

export const listWorkspaceProjectFoldersOutputSchema = {
  type: "object" as const,
  properties: {
    workspaceProject: {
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
  required: ["workspaceProject"],
};
