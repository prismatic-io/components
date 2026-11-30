import { getCustomerInfoExamplePayload } from "./customers";
import { getOrderLineItemExamplePayload } from "./orderLines";

const exampleShippingAddress = {
  name: "Jane Cooper",
  address1: "1420 Peachtree St NW",
  address2: "Apt 12B",
  city: "Atlanta",
  province: "Georgia",
  province_code: "GA",
  postal_code: "30309",
  country: "United States",
  country_code: "US",
  phone: "+1 404-555-0187",
};

const exampleOrder = {
  id: "order_7731",
  store_id: "acme_store_001",
  customer: getCustomerInfoExamplePayload.data,
  campaign_id: "42694e9e57",
  landing_site: "https://shop.example.com/collections/new-arrivals",
  financial_status: "paid",
  fulfillment_status: "shipped",
  currency_code: "USD",
  order_total: 52.03,
  order_url: "https://shop.example.com/account/orders/7731",
  discount_total: 5,
  tax_total: 3.06,
  shipping_total: 3.99,
  tracking_number: "1Z999AA10123456784",
  tracking_carrier: "UPS",
  tracking_url: "https://www.ups.com/track?tracknum=1Z999AA10123456784",
  processed_at_foreign: "2024-11-28T15:12:09+00:00",
  updated_at_foreign: "2024-11-29T10:04:51+00:00",
  shipping_address: exampleShippingAddress,
  billing_address: exampleShippingAddress,
  promos: [
    {
      code: "WELCOME5",
      amount_discounted: 5,
      type: "fixed",
    },
  ],
  lines: [getOrderLineItemExamplePayload.data],
  outreach: {
    id: "42694e9e57",
    name: "November Newsletter",
    type: "regular",
    published_time: "2024-11-28T14:00:00+00:00",
  },
  _links: [
    {
      rel: "self",
      href: "https://us1.api.mailchimp.com/3.0/ecommerce/stores/acme_store_001/orders/order_7731",
      method: "GET",
      targetSchema:
        "https://us1.api.mailchimp.com/schema/3.0/Definitions/Ecommerce/Stores/Orders/Response.json",
    },
  ],
};

export const getOrderInfoExamplePayload = {
  data: exampleOrder,
};

export const listOrdersExamplePayload = {
  data: {
    store_id: "acme_store_001",
    orders: [exampleOrder],
    total_items: 1,
    _links: [
      {
        rel: "self",
        href: "https://us1.api.mailchimp.com/3.0/ecommerce/stores/acme_store_001/orders",
        method: "GET",
        targetSchema:
          "https://us1.api.mailchimp.com/schema/3.0/Definitions/Ecommerce/Stores/Orders/CollectionResponse.json",
      },
    ],
  },
};

export const listAccountOrdersExamplePayload = {
  data: {
    orders: [exampleOrder],
    total_items: 1,
    _links: [
      {
        rel: "self",
        href: "https://us1.api.mailchimp.com/3.0/ecommerce/orders",
        method: "GET",
        targetSchema:
          "https://us1.api.mailchimp.com/schema/3.0/Definitions/Ecommerce/Orders/CollectionResponse.json",
      },
    ],
  },
};

export const selectOrderExamplePayload = {
  result: [
    {
      label: "order_12345 - john.doe@example.com",
      key: "order_12345",
    },
  ],
};

export const deleteOrderExamplePayload = {
  data: {
    success: true,
    id: "order_7731",
    message: "Order deleted successfully",
  },
};
