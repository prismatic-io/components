import { resourceLinksSchema, deleteResultSchema } from "./shared";

export const productSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    currency_code: {
      type: "string",
    },
    description: {
      type: "string",
    },
    handle: {
      type: "string",
    },
    id: {
      type: "string",
    },
    image_url: {
      type: "string",
    },
    images: {
      type: "array",
      items: {
        type: "object",
        properties: {
          _links: resourceLinksSchema,
          id: {
            type: "string",
          },
          url: {
            type: "string",
          },
          variant_ids: {
            type: "array",
            items: {
              type: "string",
            },
          },
        },
      },
    },
    published_at_foreign: {
      type: "string",
      format: "date-time",
    },
    title: {
      type: "string",
    },
    type: {
      type: "string",
    },
    url: {
      type: "string",
    },
    variants: {
      type: "array",
      items: {
        type: "object",
        properties: {
          _links: resourceLinksSchema,
          backorders: {
            type: "string",
          },
          created_at: {
            type: "string",
            format: "date-time",
          },
          id: {
            type: "string",
          },
          image_url: {
            type: "string",
          },
          inventory_quantity: {
            type: "integer",
          },
          price: {
            type: "number",
          },
          sku: {
            type: "string",
          },
          title: {
            type: "string",
          },
          updated_at: {
            type: "string",
            format: "date-time",
          },
          url: {
            type: "string",
          },
          visibility: {
            type: "string",
          },
        },
      },
    },
    vendor: {
      type: "string",
    },
  },
};

export const getProductInfoOutputSchema = productSchema;

export const listProductsOutputSchema = {
  type: "object" as const,
  properties: {
    _links: resourceLinksSchema,
    products: {
      type: "array",
      items: productSchema,
    },
    store_id: {
      type: "string",
    },
    total_items: {
      type: "integer",
    },
  },
};

export const deleteProductOutputSchema = deleteResultSchema;
