import { action, outputSchema } from "@prismatic-io/spectral";
import { getListOutputSchema } from "../../outputSchemas";
import { getListExamplePayload } from "../../examplePayloads";
import { createClient } from "../../client";
import { getListInputs } from "../../inputs";

export const getList = action({
  display: {
    label: "Get List",
    description:
      "Get information about a specific list in the Mailchimp account. Results include list members who have signed up but haven't confirmed their subscription yet and unsubscribed or cleaned.",
  },
  examplePayload: getListExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getListOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get(`/lists/${params.listId}`);
    return { data };
  },
  inputs: getListInputs,
});

export default getList;
