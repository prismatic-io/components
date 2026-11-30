import { dataSource, type Element } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { selectOrderLineItemInputs } from "../inputs";
import { selectOrderLineItemExamplePayload } from "../examplePayloads";
import type { MailchimpOrderLineItem } from "../types";
import { paginatedRequest } from "../utils/pagination";

export const selectOrderLineItem = dataSource({
  display: {
    label: "Select Order Line Item",
    description:
      "Select a line item from an order in a Mailchimp e-commerce store.",
  },
  inputs: selectOrderLineItemInputs,
  perform: async (_context, { connection, storeId, orderId }) => {
    if (!orderId) {
      return { result: [] };
    }
    const client = await createClient(connection);
    const { data } = await paginatedRequest<MailchimpOrderLineItem>({
      client,
      endpoint: `/ecommerce/stores/${encodeURIComponent(storeId)}/orders/${encodeURIComponent(orderId)}/lines`,
      dataKey: "lines",
      fetchAll: true,
    });

    const lines = data.lines as MailchimpOrderLineItem[];
    const result = lines
      .map<Element>((line) => ({
        label: line.product_title
          ? `${line.product_title} - ${line.product_variant_title || line.id}`
          : line.id.toString(),
        key: line.id.toString(),
      }))
      .sort((a, b) => (a.label < b.label ? -1 : 1));

    return { result };
  },
  dataSourceType: "picklist",
  examplePayload: selectOrderLineItemExamplePayload,
});

export default selectOrderLineItem;
