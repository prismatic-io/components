import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getServiceAccountExamplePayload } from "../../examplePayloads";
import { getServiceAccountInputs } from "../../inputs";
import { getServiceAccountOutputSchema } from "../../outputSchemas";

export const getServiceAccount = action({
  display: {
    description:
      "Receives the service account for a project used for interactions with Google Cloud KMS.",
    label: "Get Service Account",
  },
  examplePayload: getServiceAccountExamplePayload,
  inputs: getServiceAccountInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getServiceAccountOutputSchema,
  }),
  performSafety: "safe",
  perform: async (_context, { connectionInput, projectId }) => {
    const client = createClient(connectionInput);
    const { data } = await client.projects.getServiceAccount({
      projectId: projectId || undefined,
    });
    return { data } as typeof getServiceAccountExamplePayload;
  },
});
