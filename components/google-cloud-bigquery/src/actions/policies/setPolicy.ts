import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { setPolicyExamplePayload } from "../../examplePayloads";
import { setPolicyInputs } from "../../inputs";
import { policyOutputSchema } from "../../outputSchemas";

export const setPolicy = action({
  display: {
    description: "Sets the access control policy on the specified resource.",
    label: "Set Policy",
  },
  examplePayload: setPolicyExamplePayload,
  inputs: setPolicyInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: policyOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    _context,
    { connectionInput, resource, policy, updateMask },
  ) => {
    const client = createClient(connectionInput);
    const { data } = await client.tables.setIamPolicy({
      resource,
      requestBody: {
        policy,
        updateMask,
      },
    });
    return { data } as typeof setPolicyExamplePayload;
  },
  examplePerform: async () => setPolicyExamplePayload,
});
