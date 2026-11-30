import { resourceLinksSchema, deleteResultSchema } from "./shared";

export const listSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    beamer_address: {
      type: "string",
    },
    campaign_defaults: {
      type: "object",
      properties: {
        from_email: {
          type: "string",
        },
        from_name: {
          type: "string",
        },
        language: {
          type: "string",
        },
        subject: {
          type: "string",
        },
      },
    },
    contact: {
      type: "object",
      properties: {
        address1: {
          type: "string",
        },
        address2: {
          type: "string",
        },
        city: {
          type: "string",
        },
        company: {
          type: "string",
        },
        country: {
          type: "string",
        },
        phone: {
          type: "string",
        },
        state: {
          type: "string",
        },
        zip: {
          type: "string",
        },
      },
    },
    date_created: {
      type: "string",
      format: "date-time",
    },
    double_optin: {
      type: "boolean",
    },
    email_type_option: {
      type: "boolean",
    },
    has_welcome: {
      type: "boolean",
    },
    id: {
      type: "string",
    },
    list_rating: {
      type: "integer",
    },
    marketing_permissions: {
      type: "boolean",
    },
    modules: {
      type: "array",
      items: {
        type: "string",
      },
    },
    name: {
      type: "string",
    },
    notify_on_subscribe: {
      type: "string",
    },
    notify_on_unsubscribe: {
      type: "string",
    },
    permission_reminder: {
      type: "string",
    },
    stats: {
      type: "object",
      properties: {
        avg_sub_rate: {
          type: "number",
        },
        avg_unsub_rate: {
          type: "number",
        },
        campaign_count: {
          type: "integer",
        },
        campaign_last_sent: {
          type: "string",
          format: "date-time",
        },
        cleaned_count: {
          type: "integer",
        },
        cleaned_count_since_send: {
          type: "integer",
        },
        click_rate: {
          type: "number",
        },
        last_sub_date: {
          type: "string",
          format: "date-time",
        },
        last_unsub_date: {
          type: "string",
          format: "date-time",
        },
        member_count: {
          type: "integer",
        },
        member_count_since_send: {
          type: "integer",
        },
        merge_field_count: {
          type: "integer",
        },
        open_rate: {
          type: "number",
        },
        target_sub_rate: {
          type: "number",
        },
        total_contacts: {
          type: "integer",
        },
        unsubscribe_count: {
          type: "integer",
        },
        unsubscribe_count_since_send: {
          type: "integer",
        },
      },
    },
    subscribe_url_long: {
      type: "string",
    },
    subscribe_url_short: {
      type: "string",
    },
    use_archive_bar: {
      type: "boolean",
    },
    visibility: {
      type: "string",
      enum: ["pub", "prv"],
    },
    web_id: {
      type: "integer",
    },
  },
};

export const getListOutputSchema = listSchema;

export const addListOutputSchema = listSchema;

export const updateListOutputSchema = listSchema;

export const getListsInfoOutputSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    constraints: {
      type: "object",
      properties: {
        current_total_instances: {
          type: "integer",
        },
        max_instances: {
          type: "integer",
        },
        may_create: {
          type: "boolean",
        },
      },
      required: ["may_create", "max_instances"],
    },
    lists: {
      type: "array",
      items: listSchema,
    },
    total_items: {
      type: "integer",
    },
  },
  required: ["lists"],
};

export const deleteListOutputSchema = deleteResultSchema;
