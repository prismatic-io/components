import { action, outputSchema } from "@prismatic-io/spectral";
import { getStoreOutputSchema } from "../../../outputSchemas";
import { getStoreExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { getStoreInputs } from "../../../inputs";

export const getStore = action({
  display: {
    label: "Get Store",
    description: "Get information about a specific store",
  },
  examplePayload: getStoreExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getStoreOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get(
      `/ecommerce/stores/${encodeURIComponent(params.storeId)}`,
    );
    return { data };
  },
  inputs: getStoreInputs,
});

export default getStore;
