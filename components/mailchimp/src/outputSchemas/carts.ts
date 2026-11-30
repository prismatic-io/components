import { deleteResultSchema } from "./shared";
import { customerSchema } from "./customers";

import { resourceLinksSchema } from "./shared";

export const cartLineSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    id: {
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

export const cartSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    campaign_id: {
      type: "string",
    },
    checkout_url: {
      type: "string",
    },
    created_at: {
      type: "string",
      format: "date-time",
    },
    currency_code: {
      type: "string",
    },
    customer: customerSchema,
    id: {
      type: "string",
    },
    lines: {
      type: "array",
      items: cartLineSchema,
    },
    order_total: {
      type: "number",
    },
    tax_total: {
      type: "number",
    },
    updated_at: {
      type: "string",
      format: "date-time",
    },
  },
};

export const getCartOutputSchema = cartSchema;

export const listCartsOutputSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    carts: {
      type: "array",
      items: cartSchema,
    },
    store_id: {
      type: "string",
    },
    total_items: {
      type: "integer",
    },
  },
};

export const getCartLineItemOutputSchema = cartLineSchema;

export const listCartLineItemOutputSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    cart_id: {
      type: "string",
    },
    lines: {
      type: "array",
      items: cartLineSchema,
    },
    store_id: {
      type: "string",
    },
    total_items: {
      type: "integer",
    },
  },
};

export const deleteCartOutputSchema = deleteResultSchema;

export const deleteCartLineItemOutputSchema = deleteResultSchema;
