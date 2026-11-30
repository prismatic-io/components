import { resourceLinksSchema, deleteResultSchema } from "./shared";

export const customerSchema = {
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
    company: {
      type: "string",
    },
    created_at: {
      type: "string",
      format: "date-time",
    },
    email_address: {
      type: "string",
    },
    first_name: {
      type: "string",
    },
    id: {
      type: "string",
    },
    last_name: {
      type: "string",
    },
    opt_in_status: {
      type: "boolean",
    },
    orders_count: {
      type: "integer",
    },
    sms_phone_number: {
      type: "string",
    },
    total_spent: {
      type: "number",
    },
    updated_at: {
      type: "string",
      format: "date-time",
    },
  },
};

export const getCustomerInfoOutputSchema = customerSchema;

export const addCustomerOutputSchema = customerSchema;

export const updateCustomerOutputSchema = customerSchema;

export const listCustomersOutputSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    customers: {
      type: "array",
      items: customerSchema,
    },
    store_id: {
      type: "string",
    },
    total_items: {
      type: "integer",
    },
  },
};

export const deleteCustomerOutputSchema = deleteResultSchema;
