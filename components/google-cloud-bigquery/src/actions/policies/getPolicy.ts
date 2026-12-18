import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getPolicyExamplePayload } from "../../examplePayloads";
import { getPolicyInputs } from "../../inputs";
import { policyOutputSchema } from "../../outputSchemas";

export const getPolicy = action({
  display: {
    description: "Gets the access control policy for a resource.",
    label: "Get Policy",
  },
  examplePayload: getPolicyExamplePayload,
  inputs: getPolicyInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: policyOutputSchema,
  }),
  performSafety: "safe",
  perform: async (_context, { connectionInput, resource, options }) => {
    const client = createClient(connectionInput);
    const { data } = await client.tables.getIamPolicy({
      resource,
      requestBody: {
        options,
      },
    });
    return { data } as typeof getPolicyExamplePayload;
  },
});
