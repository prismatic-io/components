import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getCurrentUserInputs } from "../../inputs";
import { getCurrentUserOutputSchema } from "../../outputSchemas";
import { getCurrentUserExamplePayload } from "../../examplePayloads";

export const getCurrentUser = action({
  display: {
    label: "Get Current User",
    description: "Get metadata about the authenticated user.",
  },
  inputs: getCurrentUserInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getCurrentUserOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    const client = await createClient(params.connection);
    const { data } = await client.users.getProfile({ userId: "me" });
    return { data };
  },
  examplePayload: getCurrentUserExamplePayload,
});
