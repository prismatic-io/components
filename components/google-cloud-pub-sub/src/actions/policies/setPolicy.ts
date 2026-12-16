import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { setPolicyExamplePayload } from "../../examplePayloads";
import { setPolicyInputs } from "../../inputs";
import { setPolicyOutputSchema } from "../../outputSchemas";

export const setPolicy = action({
  display: {
    description: "Sets the access control policy on the specified resource.",
    label: "Set Policy",
  },
  inputs: setPolicyInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: setPolicyOutputSchema,
  }),
  examplePayload: setPolicyExamplePayload,
  performSafety: "notAllowed",
  perform: async (_context, { connectionInput, resource, policy }) => {
    const client = createClient(connectionInput);
    const { data } = await client.projects.schemas.setIamPolicy({
      resource,
      requestBody: {
        policy: policy || undefined,
      },
    });
    return {
      data,
    };
  },
  examplePerform: async () => setPolicyExamplePayload,
});
