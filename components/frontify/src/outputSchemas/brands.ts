import { brandSchema } from "./shared";

export const getBrandOutputSchema = {
  type: "object" as const,
  properties: {
    brand: { ...brandSchema, type: ["object", "null"] },
  },
  required: ["brand"],
};

export const listBrandLibrariesOutputSchema = {
  type: "object" as const,
  properties: {
    brand: {
      type: ["object", "null"],
      properties: {
        id: { type: "string" },
        libraries: {
          type: ["object", "null"],
          properties: {
            hasNextPage: { type: "boolean" },
            items: {
              type: ["array", "null"],
              items: {
                type: ["object", "null"],
                properties: {
                  id: { type: "string" },
                  name: { type: "string" },
                },
                required: ["id", "name"],
              },
            },
            limit: { type: "integer" },
            page: { type: "integer" },
            total: { type: "integer" },
          },
          required: ["hasNextPage", "items", "limit", "page", "total"],
        },
        name: { type: "string" },
      },
      required: ["id", "libraries", "name"],
    },
  },
  required: ["brand"],
};

export const listBrandsOutputSchema = {
  type: "object" as const,
  properties: {
    brands: {
      type: ["array", "null"],
      items: { ...brandSchema, type: ["object", "null"] },
    },
  },
  required: ["brands"],
};

export const listBrandWorkspaceProjectsOutputSchema = {
  type: "object" as const,
  properties: {
    brand: {
      type: ["object", "null"],
      properties: {
        id: { type: "string" },
        name: { type: "string" },
        workspaceProjects: {
          type: ["object", "null"],
          properties: {
            hasNextPage: { type: "boolean" },
            items: {
              type: ["array", "null"],
              items: {
                type: ["object", "null"],
                properties: {
                  id: { type: "string" },
                  name: { type: "string" },
                },
                required: ["id", "name"],
              },
            },
            limit: { type: "integer" },
            page: { type: "integer" },
            total: { type: "integer" },
          },
          required: ["hasNextPage", "items", "limit", "page", "total"],
        },
      },
      required: ["id", "name", "workspaceProjects"],
    },
  },
  required: ["brand"],
};
