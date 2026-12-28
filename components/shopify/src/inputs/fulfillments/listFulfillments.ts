import { connectionInput, getAlldata, orderId, pagination } from "../common";

export const listFulfillmentsInputs = {
  shopifyConnection: connectionInput,
  orderId,
  getAlldata: {
    ...getAlldata,
    comments:
      "This input has no effect. Shopify returns every fulfillment of an order in a single response.",
  },
  pagination: {
    ...pagination,
    comments:
      "This input has no effect. Every fulfillment of an order is returned in a single response, so Limit and the page cursor are ignored.",
  },
};
