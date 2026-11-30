import { dataSource, type Element, util } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { selectCartLineItemExamplePayload } from "../examplePayloads";
import { selectCartLineItemInputs } from "../inputs";
import type { MailchimpCartLineItem } from "../types";
import { paginatedRequest } from "../utils/pagination";

export const selectCartLineItem = dataSource({
  display: {
    label: "Select Cart Line Item",
    description:
      "Select a line item from a cart in a Mailchimp e-commerce store.",
  },
  inputs: selectCartLineItemInputs,
  perform: async (_context, { connection, storeId, cartId }) => {
    if (!cartId) {
      return { result: [] };
    }
    const client = await createClient(connection);
    const { data } = await paginatedRequest<MailchimpCartLineItem>({
      client,
      endpoint: `/ecommerce/stores/${encodeURIComponent(storeId)}/carts/${encodeURIComponent(cartId)}/lines`,
      dataKey: "lines",
      fetchAll: true,
    });

    const lines = Array.isArray(data.lines) ? data.lines : [];
    const result = lines
      .map<Element>((line: MailchimpCartLineItem) => ({
        label: line.product_title
          ? `${line.product_title} - ${line.product_variant_title || line.id}`
          : util.types.toString(line.id),
        key: util.types.toString(line.id),
      }))
      .sort((a, b) => (a.label < b.label ? -1 : 1));

    return { result };
  },
  dataSourceType: "picklist",
  examplePayload: selectCartLineItemExamplePayload,
});

export default selectCartLineItem;
