export const getWebhookExamplePayload = {
  data: {
    id: "f4c8b5d2e3",
    url: "https://example.com/webhooks/mailchimp",
    events: {
      subscribe: true,
      unsubscribe: true,
      profile: true,
      cleaned: false,
      upemail: true,
      campaign: false,
    },
    sources: {
      user: true,
      admin: true,
      api: false,
    },
    list_id: "a1b2c3d4e5",
    _links: [
      {
        rel: "self",
        href: "https://us1.api.mailchimp.com/3.0/lists/a1b2c3d4e5/webhooks/f4c8b5d2e3",
        method: "GET",
        targetSchema:
          "https://us1.api.mailchimp.com/schema/3.0/Definitions/Lists/Webhooks/Response.json",
      },
      {
        rel: "parent",
        href: "https://us1.api.mailchimp.com/3.0/lists/a1b2c3d4e5/webhooks",
        method: "GET",
        targetSchema:
          "https://us1.api.mailchimp.com/schema/3.0/Definitions/Lists/Webhooks/CollectionResponse.json",
      },
      {
        rel: "update",
        href: "https://us1.api.mailchimp.com/3.0/lists/a1b2c3d4e5/webhooks/f4c8b5d2e3",
        method: "PATCH",
        targetSchema:
          "https://us1.api.mailchimp.com/schema/3.0/Definitions/Lists/Webhooks/Response.json",
        schema:
          "https://us1.api.mailchimp.com/schema/3.0/Definitions/Lists/Webhooks/PATCH.json",
      },
      {
        rel: "delete",
        href: "https://us1.api.mailchimp.com/3.0/lists/a1b2c3d4e5/webhooks/f4c8b5d2e3",
        method: "DELETE",
      },
    ],
  },
};

export const addWebhookExamplePayload = getWebhookExamplePayload;

export const updateWebhookExamplePayload = {
  data: {
    ...getWebhookExamplePayload.data,
    url: "https://example.com/webhooks/mailchimp-updated",
    events: {
      subscribe: true,
      unsubscribe: true,
      profile: true,
      cleaned: true,
      upemail: true,
      campaign: true,
    },
  },
};

export const listWebhooksExamplePayload = {
  data: [
    {
      id: "f4c8b5d2e3",
      url: "https://example.com/webhooks/mailchimp",
      events: {
        subscribe: true,
        unsubscribe: true,
        profile: true,
        cleaned: false,
        upemail: true,
        campaign: false,
      },
      sources: {
        user: true,
        admin: true,
        api: false,
      },
      list_id: "a1b2c3d4e5",
    },
    {
      id: "b7e2a9c4d1",
      url: "https://example.com/webhooks/mailchimp-backup",
      events: {
        subscribe: true,
        unsubscribe: true,
        profile: false,
        cleaned: true,
        upemail: false,
        campaign: true,
      },
      sources: {
        user: true,
        admin: false,
        api: true,
      },
      list_id: "a1b2c3d4e5",
    },
  ],
};

export const deleteWebhookExamplePayload = {
  data: {
    success: true,
    id: "f4c8b5d2e3",
    message: "Webhook deleted successfully",
  },
};

export const selectWebhookExamplePayload = {
  result: [
    {
      label: "https://example.com/webhook",
      key: "f4c8b5d2e3",
    },
  ],
};
