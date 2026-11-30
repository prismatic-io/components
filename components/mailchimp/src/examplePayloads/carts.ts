import { getCartLineItemExamplePayload } from "./cartLines";
import { getCustomerInfoExamplePayload } from "./customers";

const exampleCart = {
  id: "cart_5512",
  customer: getCustomerInfoExamplePayload.data,
  campaign_id: "42694e9e57",
  checkout_url: "https://shop.example.com/checkout/cart_5512",
  currency_code: "USD",
  order_total: 24.99,
  tax_total: 1.5,
  lines: [getCartLineItemExamplePayload.data],
  created_at: "2024-12-03T20:41:16+00:00",
  updated_at: "2024-12-03T20:47:02+00:00",
  _links: [
    {
      rel: "self",
      href: "https://us1.api.mailchimp.com/3.0/ecommerce/stores/acme_store_001/carts/cart_5512",
      method: "GET",
      targetSchema:
        "https://us1.api.mailchimp.com/schema/3.0/Definitions/Ecommerce/Stores/Carts/Response.json",
    },
  ],
};

export const getCartExamplePayload = {
  data: exampleCart,
};

export const listCartsExamplePayload = {
  data: {
    store_id: "acme_store_001",
    carts: [exampleCart],
    total_items: 1,
    _links: [
      {
        rel: "self",
        href: "https://us1.api.mailchimp.com/3.0/ecommerce/stores/acme_store_001/carts",
        method: "GET",
        targetSchema:
          "https://us1.api.mailchimp.com/schema/3.0/Definitions/Ecommerce/Stores/Carts/CollectionResponse.json",
      },
    ],
  },
};

export const selectCartExamplePayload = {
  result: [
    {
      label: "cart_abc123 - john.doe@example.com",
      key: "cart_abc123",
    },
  ],
};

export const deleteCartExamplePayload = {
  data: {
    success: true,
    id: "cart_5512",
    message: "Cart deleted successfully",
  },
};
