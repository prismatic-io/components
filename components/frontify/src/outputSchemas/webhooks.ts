import { userSchema } from "./shared";

export const installWebhookOutputSchema = {
  type: "object" as const,
  properties: {
    installProjectWebhook: {
      type: ["object", "null"],
      properties: {
        webhook: {
          type: "object" as const,
          properties: {
            createdAt: { type: "string", format: "date-time" },
            creator: userSchema,
            id: { type: "string" },
            name: { type: "string" },
            notificationUrl: { type: "string", format: "uri" },
            secret: { type: "string" },
          },
          required: [
            "createdAt",
            "creator",
            "id",
            "name",
            "notificationUrl",
            "secret",
          ],
        },
      },
      required: ["webhook"],
    },
  },
  required: ["installProjectWebhook"],
};

export const listWebhooksOutputSchema = {
  type: "object" as const,
  properties: {
    webhooks: {
      type: ["object", "null"],
      properties: {
        hasNextPage: { type: "boolean" },
        items: {
          type: ["array", "null"],
          items: {
            type: ["object", "null"],
            properties: {
              __typename: { type: "string", enum: ["ProjectWebhook"] },
              createdAt: { type: "string", format: "date-time" },
              creator: userSchema,
              id: { type: "string" },
              name: { type: "string" },
              notificationUrl: { type: "string", format: "uri" },
              project: {
                type: "object" as const,
                properties: {
                  id: { type: "string" },
                },
                required: ["id"],
              },
              secret: { type: "string" },
            },
            required: [
              "createdAt",
              "creator",
              "id",
              "name",
              "notificationUrl",
              "secret",
            ],
          },
        },
        limit: { type: "integer" },
        page: { type: "integer" },
        total: { type: "integer" },
      },
      required: ["hasNextPage", "items", "limit", "page", "total"],
    },
  },
  required: ["webhooks"],
};

export const uninstallWebhookOutputSchema = {
  type: "object" as const,
  properties: {
    uninstallWebhook: {
      type: ["object", "null"],
      properties: {
        webhook: {
          type: "object" as const,
          properties: {
            id: { type: "string" },
          },
          required: ["id"],
        },
      },
      required: ["webhook"],
    },
  },
  required: ["uninstallWebhook"],
};
