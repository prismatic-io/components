const exampleOrderLine = {
  id: "line_order_7731_1",
  product_id: "prod_tee_001",
  product_title: "Organic Cotton T-Shirt",
  product_variant_id: "var_tee_001_l_blue",
  product_variant_title: "Large / Blue",
  image_url: "https://shop.example.com/images/organic-cotton-t-shirt-blue.jpg",
  quantity: 2,
  price: 49.98,
  discount: 5,
  _links: [
    {
      rel: "self",
      href: "https://us1.api.mailchimp.com/3.0/ecommerce/stores/acme_store_001/orders/order_7731/lines/line_order_7731_1",
      method: "GET",
      targetSchema:
        "https://us1.api.mailchimp.com/schema/3.0/Definitions/Ecommerce/Stores/Orders/Lines/Response.json",
    },
  ],
};

export const getOrderLineItemExamplePayload = {
  data: exampleOrderLine,
};

export const listOrderLineItemsExamplePayload = {
  data: {
    store_id: "acme_store_001",
    order_id: "order_7731",
    lines: [exampleOrderLine],
    total_items: 1,
    _links: [
      {
        rel: "self",
        href: "https://us1.api.mailchimp.com/3.0/ecommerce/stores/acme_store_001/orders/order_7731/lines",
        method: "GET",
        targetSchema:
          "https://us1.api.mailchimp.com/schema/3.0/Definitions/Ecommerce/Stores/Orders/Lines/CollectionResponse.json",
      },
    ],
  },
};

export const selectOrderLineItemExamplePayload = {
  result: [
    {
      label: "T-Shirt - Size L Blue",
      key: "line_abc123",
    },
  ],
};

export const deleteOrderLineItemExamplePayload = {
  data: {
    success: true,
    id: "line_order_7731_1",
    message: "Order line item deleted successfully",
  },
};
