import { userItemsSchema } from "./shared";

export const getAccountIdOutputSchema = {
  type: "object" as const,
  properties: {
    account: {
      type: "object" as const,
      properties: {
        id: { type: "string" },
      },
      required: ["id"],
    },
  },
  required: ["account"],
};

export const listUserGroupsOutputSchema = {
  type: "object" as const,
  properties: {
    account: {
      type: "object" as const,
      properties: {
        id: { type: "string" },
        userGroups: {
          type: ["object", "null"],
          properties: {
            hasNextPage: { type: "boolean" },
            items: {
              type: ["array", "null"],
              items: {
                type: ["object", "null"],
                properties: {
                  id: { type: "string" },
                  name: { type: ["string", "null"] },
                  users: { ...userItemsSchema, type: ["object", "null"] },
                },
                required: ["id", "name", "users"],
              },
            },
            limit: { type: "integer" },
            page: { type: "integer" },
            total: { type: "integer" },
          },
          required: ["hasNextPage", "items", "limit", "page", "total"],
        },
      },
      required: ["id", "userGroups"],
    },
  },
  required: ["account"],
};

export const listUsersOutputSchema = {
  type: "object" as const,
  properties: {
    account: {
      type: "object" as const,
      properties: {
        users: { ...userItemsSchema, type: ["object", "null"] },
      },
      required: ["users"],
    },
  },
  required: ["account"],
};
