import { action, outputSchema } from "@prismatic-io/spectral";
import { listCartsOutputSchema } from "../../../outputSchemas";
import { listCartsExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { listCartsInputs } from "../../../inputs";
import { paginatedRequest } from "../../../utils/pagination";

export const listCarts = action({
  display: {
    label: "List Carts",
    description: "Get information about a store's carts",
  },
  examplePayload: listCartsExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listCartsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    return paginatedRequest({
      client,
      endpoint: `/ecommerce/stores/${encodeURIComponent(params.storeId)}/carts`,
      dataKey: "carts",
      fetchAll: params.fetchAll,
      count: params.pagination?.count,
      offset: params.pagination?.offset,
    });
  },
  examplePerform: async () => listCartsExamplePayload,
  inputs: listCartsInputs,
});

export default listCarts;
