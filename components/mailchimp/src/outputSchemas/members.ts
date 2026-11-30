import { resourceLinksSchema, deleteResultSchema } from "./shared";

export const memberSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    consents_to_one_to_one_messaging: {
      type: "boolean",
    },
    contact_id: {
      type: "string",
    },
    email_address: {
      type: "string",
    },
    email_client: {
      type: "string",
    },
    email_type: {
      type: "string",
    },
    full_name: {
      type: "string",
    },
    id: {
      type: "string",
    },
    interests: {
      type: "object",
      additionalProperties: {
        type: "boolean",
      },
    },
    ip_opt: {
      type: "string",
    },
    ip_signup: {
      type: "string",
    },
    language: {
      type: "string",
    },
    last_changed: {
      type: "string",
      format: "date-time",
    },
    last_note: {
      type: "object",
      properties: {
        created_at: {
          type: "string",
          format: "date-time",
        },
        created_by: {
          type: "string",
        },
        note: {
          type: "string",
        },
        note_id: {
          type: "integer",
        },
      },
    },
    list_id: {
      type: "string",
    },
    location: {
      type: "object",
      properties: {
        country_code: {
          type: "string",
        },
        dstoff: {
          type: "integer",
        },
        gmtoff: {
          type: "integer",
        },
        latitude: {
          type: "number",
        },
        longitude: {
          type: "number",
        },
        region: {
          type: "string",
        },
        timezone: {
          type: "string",
        },
      },
    },
    marketing_permissions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          enabled: {
            type: "boolean",
          },
          marketing_permission_id: {
            type: "string",
          },
          text: {
            type: "string",
          },
        },
      },
    },
    member_rating: {
      type: "integer",
    },
    merge_fields: {
      type: "object",
      additionalProperties: true,
    },
    sms_phone_number: {
      type: "string",
    },
    sms_subscription_last_updated: {
      type: "string",
    },
    sms_subscription_status: {
      type: "string",
      enum: ["subscribed", "unsubscribed", "nonsubscribed", "pending"],
    },
    source: {
      type: "string",
    },
    stats: {
      type: "object",
      properties: {
        avg_click_rate: {
          type: "number",
        },
        avg_open_rate: {
          type: "number",
        },
        ecommerce_data: {
          type: "object",
          properties: {
            currency_code: {
              type: "string",
            },
            number_of_orders: {
              type: "number",
            },
            total_revenue: {
              type: "number",
            },
          },
        },
      },
    },
    status: {
      type: "string",
      enum: [
        "subscribed",
        "unsubscribed",
        "cleaned",
        "pending",
        "transactional",
        "archived",
      ],
    },
    tags: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: {
            type: "integer",
          },
          name: {
            type: "string",
          },
        },
      },
    },
    tags_count: {
      type: "integer",
    },
    timestamp_opt: {
      type: "string",
      format: "date-time",
    },
    timestamp_signup: {
      type: "string",
      format: "date-time",
    },
    unique_email_id: {
      type: "string",
    },
    unsubscribe_reason: {
      type: "string",
    },
    vip: {
      type: "boolean",
    },
    web_id: {
      type: "integer",
    },
  },
};

export const getMemberOutputSchema = memberSchema;

export const addMemberOutputSchema = memberSchema;

export const updateMemberOutputSchema = memberSchema;

export const listMembersOutputSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    list_id: {
      type: "string",
    },
    members: {
      type: "array",
      items: memberSchema,
    },
    total_items: {
      type: "integer",
    },
  },
};

export const archiveMemberOutputSchema = deleteResultSchema;

export const deleteMemberOutputSchema = deleteResultSchema;
