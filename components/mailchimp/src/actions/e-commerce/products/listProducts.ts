import { action, outputSchema } from "@prismatic-io/spectral";
import { listProductsOutputSchema } from "../../../outputSchemas";
import { listProductsExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { listProductsInputs } from "../../../inputs";
import { paginatedRequest } from "../../../utils/pagination";

export const listProducts = action({
  display: {
    label: "List Products",
    description: "List all products from a store",
  },
  examplePayload: listProductsExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listProductsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    return paginatedRequest({
      client,
      endpoint: `/ecommerce/stores/${encodeURIComponent(params.storeId)}/products`,
      dataKey: "products",
      fetchAll: params.fetchAll,
      count: params.pagination?.count,
      offset: params.pagination?.offset,
    });
  },
  examplePerform: async () => listProductsExamplePayload,
  inputs: listProductsInputs,
});

export default listProducts;
