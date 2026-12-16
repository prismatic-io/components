import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getPolicyExamplePayload } from "../../examplePayloads";
import { getPolicyInputs } from "../../inputs";
import { getPolicyOutputSchema } from "../../outputSchemas";

export const getPolicy = action({
  display: {
    description: "Gets the access control policy for a resource.",
    label: "Get Policy",
  },
  inputs: getPolicyInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getPolicyOutputSchema,
  }),
  examplePayload: getPolicyExamplePayload,
  performSafety: "safe",
  perform: async (_context, { connectionInput, resource, requestedPolicyVersion }) => {
    const client = createClient(connectionInput);
    const { data } = await client.projects.schemas.getIamPolicy({
      resource,
      "options.requestedPolicyVersion": requestedPolicyVersion || undefined,
    });
    return {
      data,
    };
  },
});
