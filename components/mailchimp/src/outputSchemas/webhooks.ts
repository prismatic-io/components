import { resourceLinksSchema, deleteResultSchema } from "./shared";

export const webhookSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    events: {
      type: "object",
      properties: {
        campaign: {
          type: "boolean",
        },
        cleaned: {
          type: "boolean",
        },
        profile: {
          type: "boolean",
        },
        sms_campaign: {
          type: "boolean",
        },
        sms_subscribe: {
          type: "boolean",
        },
        sms_unsubscribe: {
          type: "boolean",
        },
        subscribe: {
          type: "boolean",
        },
        unsubscribe: {
          type: "boolean",
        },
        upemail: {
          type: "boolean",
        },
        upsms: {
          type: "boolean",
        },
      },
    },
    id: {
      type: "string",
    },
    list_id: {
      type: "string",
    },
    sources: {
      type: "object",
      properties: {
        admin: {
          type: "boolean",
        },
        api: {
          type: "boolean",
        },
        user: {
          type: "boolean",
        },
      },
    },
    url: {
      type: "string",
    },
  },
};

export const getWebhookOutputSchema = webhookSchema;

export const addWebhookOutputSchema = webhookSchema;

export const updateWebhookOutputSchema = webhookSchema;

export const listWebhooksOutputSchema = {
  type: "array" as const,
  items: webhookSchema,
};

export const deleteWebhookOutputSchema = deleteResultSchema;
