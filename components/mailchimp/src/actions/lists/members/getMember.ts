import { action, outputSchema } from "@prismatic-io/spectral";
import { getMemberOutputSchema } from "../../../outputSchemas";
import { getMemberExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { getMemberInputs } from "../../../inputs";

export const getMember = action({
  display: {
    label: "Get Member",
    description:
      "Get information about a specific list member, including a currently subscribed, unsubscribed, or bounced member",
  },
  examplePayload: getMemberExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getMemberOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const { data } = await client.get(
      `/lists/${params.listId}/members/${encodeURIComponent(params.subscriberHash)}`,
    );
    return { data };
  },
  inputs: getMemberInputs,
});

export default getMember;
