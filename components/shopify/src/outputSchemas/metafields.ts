import { pageInfoSchema, userErrorsArraySchema } from "./shared";

const metafieldSchema = {
  type: "object" as const,
  properties: {
    key: { type: "string" as const },
    value: { type: "string" as const },
    type: { type: "string" as const },
    namespace: { type: "string" as const },
    description: { type: ["string", "null"] },
    owner: { type: ["object", "null"] },
    jsonValue: { type: ["string", "null"] },
    createdAt: { type: "string" as const },
    updatedAt: { type: "string" as const },
  },
};

export const listMetafieldsGqlOutputSchema = {
  type: "object" as const,
  properties: {
    metafields: { type: "array" as const, items: metafieldSchema },
    pageInfo: pageInfoSchema,
  },
};

export const setMetafieldGqlOutputSchema = {
  type: "object" as const,
  properties: {
    metafields: { type: ["array", "null"], items: metafieldSchema },
    userErrors: userErrorsArraySchema,
  },
};

export const deleteMetafieldGqlOutputSchema = {
  type: "object" as const,
  properties: {
    deletedMetafields: {
      type: ["array", "null"],
      items: {
        type: ["object", "null"],
        properties: {
          key: { type: "string" as const },
          namespace: { type: "string" as const },
          ownerId: { type: "string" as const },
        },
      },
    },
    userErrors: userErrorsArraySchema,
  },
};
