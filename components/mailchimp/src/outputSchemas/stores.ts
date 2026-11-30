import { resourceLinksSchema } from "./shared";

export const storeSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    address: {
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
        country: {
          type: "string",
        },
        country_code: {
          type: "string",
        },
        latitude: {
          type: "number",
        },
        longitude: {
          type: "number",
        },
        postal_code: {
          type: "string",
        },
        province: {
          type: "string",
        },
        province_code: {
          type: "string",
        },
      },
    },
    automations: {
      type: "object",
      properties: {
        abandoned_browse: {
          type: "object",
          properties: {
            id: {
              type: "string",
            },
            is_supported: {
              type: "boolean",
            },
            status: {
              type: "string",
              enum: ["save", "sending", "paused"],
            },
          },
        },
        abandoned_cart: {
          type: "object",
          properties: {
            id: {
              type: "string",
            },
            is_supported: {
              type: "boolean",
            },
            status: {
              type: "string",
              enum: ["save", "sending", "paused"],
            },
          },
        },
      },
    },
    connected_site: {
      type: "object",
      properties: {
        site_foreign_id: {
          type: "string",
        },
        site_script: {
          type: "object",
          properties: {
            fragment: {
              type: "string",
            },
            url: {
              type: "string",
            },
          },
        },
      },
    },
    created_at: {
      type: "string",
      format: "date-time",
    },
    currency_code: {
      type: "string",
    },
    domain: {
      type: "string",
    },
    email_address: {
      type: "string",
    },
    id: {
      type: "string",
    },
    is_syncing: {
      type: "boolean",
    },
    list_id: {
      type: "string",
    },
    list_is_active: {
      type: "boolean",
    },
    money_format: {
      type: "string",
    },
    name: {
      type: "string",
    },
    phone: {
      type: "string",
    },
    platform: {
      type: "string",
    },
    primary_locale: {
      type: "string",
    },
    timezone: {
      type: "string",
    },
    updated_at: {
      type: "string",
      format: "date-time",
    },
  },
};

export const getStoreOutputSchema = storeSchema;

export const listStoresOutputSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    stores: {
      type: "array",
      items: storeSchema,
    },
    total_items: {
      type: "integer",
    },
  },
};
