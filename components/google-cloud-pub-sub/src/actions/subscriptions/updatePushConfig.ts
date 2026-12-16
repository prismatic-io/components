import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { updatePushConfigExamplePayload } from "../../examplePayloads";
import { updatePushConfigInputs } from "../../inputs";
import { updatePushConfigOutputSchema } from "../../outputSchemas";

export const updatePushConfig = action({
  display: {
    label: "Update Push Config",
    description:
      "Changes a push subscription to a pull subscription (signified by an empty push config) or vice versa, or updates the endpoint URL and other attributes of a push subscription.",
  },
  inputs: updatePushConfigInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updatePushConfigOutputSchema,
  }),
  examplePayload: updatePushConfigExamplePayload,
  performSafety: "notAllowed",
  perform: async (
    _context,
    { connectionInput, projectId, subscription, pushConfiguration, subscriptionNameOrFullFormat },
  ) => {
    const client = createClient(connectionInput);
    const subscriptionName = subscriptionNameOrFullFormat
      ? subscription
      : `projects/${projectId}/subscriptions/${subscription}`;
    const { data } = await client.projects.subscriptions.modifyPushConfig({
      subscription: subscriptionName,
      requestBody: {
        pushConfig: {
          pushEndpoint: pushConfiguration.pushEndpoint || undefined,
          attributes: pushConfiguration.attributes || undefined,
          oidcToken: pushConfiguration.oidcToken || undefined,
        },
      },
    });
    return {
      data,
    };
  },
  examplePerform: async () => updatePushConfigExamplePayload,
});
