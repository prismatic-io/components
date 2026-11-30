import { deleteResultSchema } from "./shared";
import { customerSchema } from "./customers";

import { resourceLinksSchema } from "./shared";

export const orderLineSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    discount: {
      type: "number",
    },
    id: {
      type: "string",
    },
    image_url: {
      type: "string",
    },
    price: {
      type: "number",
    },
    product_id: {
      type: "string",
    },
    product_title: {
      type: "string",
    },
    product_variant_id: {
      type: "string",
    },
    product_variant_title: {
      type: "string",
    },
    quantity: {
      type: "integer",
    },
  },
};

export const orderSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    billing_address: {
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
        country_code: {
          type: "string",
        },
        latitude: {
          type: "number",
        },
        longitude: {
          type: "number",
        },
        name: {
          type: "string",
        },
        phone: {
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
    campaign_id: {
      type: "string",
    },
    cancelled_at_foreign: {
      type: "string",
      format: "date-time",
    },
    cart_id: {
      type: "string",
    },
    currency_code: {
      type: "string",
    },
    customer: customerSchema,
    discount_total: {
      type: "number",
    },
    financial_status: {
      type: "string",
    },
    fulfillment_status: {
      type: "string",
    },
    id: {
      type: "string",
    },
    landing_site: {
      type: "string",
    },
    lines: {
      type: "array",
      items: orderLineSchema,
    },
    order_total: {
      type: "number",
    },
    order_url: {
      type: "string",
    },
    outreach: {
      type: "object",
      properties: {
        id: {
          type: "string",
        },
        name: {
          type: "string",
        },
        published_time: {
          type: "string",
          format: "date-time",
        },
        type: {
          type: "string",
        },
      },
    },
    processed_at_foreign: {
      type: "string",
      format: "date-time",
    },
    promos: {
      type: "array",
      items: {
        type: "object",
        properties: {
          amount_discounted: {
            type: "number",
          },
          code: {
            type: "string",
          },
          type: {
            type: "string",
            enum: ["fixed", "percentage"],
          },
        },
      },
    },
    shipping_address: {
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
        country_code: {
          type: "string",
        },
        latitude: {
          type: "number",
        },
        longitude: {
          type: "number",
        },
        name: {
          type: "string",
        },
        phone: {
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
    shipping_total: {
      type: "number",
    },
    store_id: {
      type: "string",
    },
    tax_total: {
      type: "number",
    },
    tracking_carrier: {
      type: "string",
    },
    tracking_code: {
      type: "string",
      enum: ["prec"],
    },
    tracking_number: {
      type: "string",
    },
    tracking_url: {
      type: "string",
    },
    updated_at_foreign: {
      type: "string",
      format: "date-time",
    },
  },
};

export const getOrderInfoOutputSchema = orderSchema;

export const listOrdersOutputSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    orders: {
      type: "array",
      items: orderSchema,
    },
    store_id: {
      type: "string",
    },
    total_items: {
      type: "integer",
    },
  },
};

export const listAccountOrdersOutputSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    orders: {
      type: "array",
      items: orderSchema,
    },
    total_items: {
      type: "integer",
    },
  },
};

export const getOrderLineItemOutputSchema = orderLineSchema;

export const listOrderLineItemsOutputSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    lines: {
      type: "array",
      items: orderLineSchema,
    },
    order_id: {
      type: "string",
    },
    store_id: {
      type: "string",
    },
    total_items: {
      type: "integer",
    },
  },
};

export const deleteOrderOutputSchema = deleteResultSchema;

export const deleteOrderLineItemOutputSchema = deleteResultSchema;
