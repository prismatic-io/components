import { trigger } from "@prismatic-io/spectral";
import { deleteSubscriptionTrigger, getBase64FromUrl, replaceSubscriptionOnDeploy } from "ms-utils";
import { createClient } from "../client";
import { webhookLifecycleExamplePayload } from "../examplePayloads";
import { webhookLifecycleInputs } from "../inputs";
import { computeResourceBasedOnConnection, createWebhookPerformFN } from "../util";

export const webhookLifecycle = trigger({
  display: {
    label: "Calendar Event Webhook",
    description:
      "Receive calendar event notifications from Outlook. Automatically creates and manages a webhook subscription for calendar events when the instance is deployed, and removes the subscription when the instance is deleted. Supports scheduled renewal to keep the subscription active.",
  },
  scheduleSupport: "valid",
  synchronousResponseSupport: "invalid",
  allowsBranching: true,
  inputs: webhookLifecycleInputs,
  staticBranchNames: ["Notification", "URL Validation", "Scheduled Renewal"],
  perform: createWebhookPerformFN("event"),
  examplePayload: webhookLifecycleExamplePayload,
  webhookLifecycleHandlers: {
    create: async (context, { connection, expirationDateTime, notificationSecret }) => {
      const client = createClient(connection, context.debug.enabled);
      const { crossFlowState } = await replaceSubscriptionOnDeploy(
        client,
        {
          resource: computeResourceBasedOnConnection(connection, "me/events"),
          changeType: "updated",
          expirationDateTime,
          clientState: notificationSecret,
        },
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
        `Deleted webhook subscription for flow ${context.flow.name} (${context.flow.id})`,
      );
    },
  },
});
