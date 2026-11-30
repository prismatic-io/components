import { trigger } from "@prismatic-io/spectral";
import { deleteSubscriptionTrigger, getBase64FromUrl, replaceSubscriptionOnDeploy } from "ms-utils";
import { createClient } from "../client";
import { mailFolderWebhookExamplePayload } from "../examplePayloads";
import { mailFolderWebhookInputs } from "../inputs";
import { computeResourceBasedOnConnection, createWebhookPerformFN } from "../util";

export const mailFolderWebhook = trigger({
  display: {
    label: "Mail Message Webhook",
    description:
      "Receive mail message notifications from Outlook. Automatically creates and manages a webhook subscription for mail messages when the instance is deployed, and removes the subscription when the instance is deleted. Supports scheduled renewal to keep the subscription active.",
  },
  scheduleSupport: "valid",
  synchronousResponseSupport: "invalid",
  allowsBranching: true,
  inputs: mailFolderWebhookInputs,
  staticBranchNames: ["Notification", "URL Validation", "Scheduled Renewal"],
  perform: createWebhookPerformFN("message"),
  examplePayload: mailFolderWebhookExamplePayload,
  webhookLifecycleHandlers: {
    create: async (
      context,
      { connection, expirationDateTime, folderId, changeTypes, notificationSecret },
    ) => {
      const client = createClient(connection, context.debug.enabled);
      const resource = computeResourceBasedOnConnection(
        connection,
        folderId ? `me/mailFolders/${folderId}/messages` : "me/messages",
      );
      const { crossFlowState } = await replaceSubscriptionOnDeploy(
        client,
        { resource, changeType: changeTypes, expirationDateTime, clientState: notificationSecret },
        context,
      );
      return { crossFlowState };
    },
    delete: async (context, params) => {
      const client = createClient(params.connection, context.debug.enabled);
      const flowKey = getBase64FromUrl(context.webhookUrls[context.flow.name]);
      await deleteSubscriptionTrigger(client, context);
      context.crossFlowState[flowKey] = undefined;
      context.logger.info(
        `Deleted mail webhook subscription for flow ${context.flow.name} (${context.flow.id})`,
      );
    },
  },
});
