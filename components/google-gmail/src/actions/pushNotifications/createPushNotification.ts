import type { gmail_v1 } from "@googleapis/gmail";
import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { createPushNotificationInputs } from "../../inputs";
import { createPushNotificationExamplePayload } from "../../examplePayloads";
import { createPushNotificationOutputSchema } from "../../outputSchemas";

export const createPushNotification = action({
  display: {
    label: "Create Push Notification (Watch Request)",
    description: "Enables the ability to send update notifications like new messages received.",
  },
  inputs: createPushNotificationInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createPushNotificationOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, { connection, userIdInput, topicNameInput, labelIdsInput }) => {
    const client = await createClient(connection);
    const requestBody: gmail_v1.Schema$WatchRequest = { topicName: topicNameInput };
    if (labelIdsInput.length > 0) {
      requestBody.labelIds = labelIdsInput;
    }
    const { data } = await client.users.watch({ userId: userIdInput, requestBody });
    return { data };
  },
  examplePerform: async () => createPushNotificationExamplePayload,
  examplePayload: createPushNotificationExamplePayload,
});
