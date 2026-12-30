import { action } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { deletePushNotificationInputs } from "../../inputs";
import { deletePushNotificationExamplePayload } from "../../examplePayloads";

export const deletePushNotification = action({
  display: {
    label: "Delete Push Notification (Stop Mailbox Updates)",
    description: "Stop push notifications for the mailbox.",
  },
  inputs: deletePushNotificationInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, userIdInput }) => {
    const client = await createClient(connection);
    const { data } = await client.users.stop({
      userId: userIdInput,
    });
    return { data };
  },
  examplePerform: async () => deletePushNotificationExamplePayload,
  examplePayload: deletePushNotificationExamplePayload,
});
