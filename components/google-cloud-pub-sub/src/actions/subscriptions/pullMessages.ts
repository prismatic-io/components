import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { pullMessagesExamplePayload } from "../../examplePayloads";
import { pullMessagesInputs } from "../../inputs";
import { pullMessagesOutputSchema } from "../../outputSchemas";

export const pullMessages = action({
  display: {
    label: "Pull Messages",
    description: "Pulls messages from the server.",
  },
  inputs: pullMessagesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: pullMessagesOutputSchema,
  }),
  examplePayload: pullMessagesExamplePayload,
  performSafety: "notAllowed",
  perform: async (
    _context,
    {
      connectionInput,
      projectId,
      subscription,
      returnImmediately,
      maxMessages,
      subscriptionNameOrFullFormat,
    },
  ) => {
    const client = createClient(connectionInput);
    const subscriptionName = subscriptionNameOrFullFormat
      ? subscription
      : `projects/${projectId}/subscriptions/${subscription}`;
    const { data } = await client.projects.subscriptions.pull({
      subscription: subscriptionName,
      requestBody: {
        returnImmediately: returnImmediately || undefined,
        maxMessages: maxMessages || undefined,
      },
    });
    return {
      data,
    };
  },
  examplePerform: async () => pullMessagesExamplePayload,
});
