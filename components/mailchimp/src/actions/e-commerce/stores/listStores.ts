import { action, outputSchema } from "@prismatic-io/spectral";
import { listStoresOutputSchema } from "../../../outputSchemas";
import { listStoresExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { listStoresInputs } from "../../../inputs";

export const listStores = action({
  display: {
    label: "List Stores",
    description: "Get information about all stores in the account",
  },
  examplePayload: listStoresExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listStoresOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get("/ecommerce/stores");
    return { data };
  },
  inputs: listStoresInputs,
});

export default listStores;
