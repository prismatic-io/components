const exampleCartLine = {
  id: "line_cart_5512_1",
  product_id: "prod_tee_001",
  product_title: "Organic Cotton T-Shirt",
  product_variant_id: "var_tee_001_l_blue",
  product_variant_title: "Large / Blue",
  quantity: 1,
  price: 24.99,
  _links: [
    {
      rel: "self",
      href: "https://us1.api.mailchimp.com/3.0/ecommerce/stores/acme_store_001/carts/cart_5512/lines/line_cart_5512_1",
      method: "GET",
      targetSchema:
        "https://us1.api.mailchimp.com/schema/3.0/Definitions/Ecommerce/Stores/Carts/Lines/Response.json",
    },
  ],
};

export const getCartLineItemExamplePayload = {
  data: exampleCartLine,
};

export const listCartLineItemExamplePayload = {
  data: {
    store_id: "acme_store_001",
    cart_id: "cart_5512",
    lines: [exampleCartLine],
    total_items: 1,
    _links: [
      {
        rel: "self",
        href: "https://us1.api.mailchimp.com/3.0/ecommerce/stores/acme_store_001/carts/cart_5512/lines",
        method: "GET",
        targetSchema:
          "https://us1.api.mailchimp.com/schema/3.0/Definitions/Ecommerce/Stores/Carts/Lines/CollectionResponse.json",
      },
    ],
  },
};

export const deleteCartLineItemExamplePayload = {
  data: {
    success: true,
    id: "line_cart_5512_1",
    message: "Cart line item deleted successfully",
  },
};

export const selectCartLineItemExamplePayload = {
  result: [
    {
      label: "Organic Cotton T-Shirt - Large / Blue",
      key: "line_cart_5512_1",
    },
  ],
};
