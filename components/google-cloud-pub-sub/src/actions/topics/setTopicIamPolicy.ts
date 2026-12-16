import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { setTopicIamPolicyExamplePayload } from "../../examplePayloads";
import { setTopicIamPolicyInputs } from "../../inputs";
import { setTopicIamPolicyOutputSchema } from "../../outputSchemas";

export const setTopicIamPolicy = action({
  display: {
    label: "Set Gmail IAM Policy for Topic",
    description: "Configure a topic to allow publish notifications from Gmail.",
  },
  inputs: setTopicIamPolicyInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: setTopicIamPolicyOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (_context, { connectionInput, topic }) => {
    const client = createClient(connectionInput);

    const { data } = await client.projects.topics.setIamPolicy({
      resource: topic,
      requestBody: {
        policy: {
          bindings: [
            {
              role: "roles/pubsub.publisher",
              members: ["serviceAccount:gmail-api-push@system.gserviceaccount.com"],
            },
          ],
        },
      },
    });
    return { data };
  },
  examplePerform: async () => setTopicIamPolicyExamplePayload,
  examplePayload: setTopicIamPolicyExamplePayload,
});
