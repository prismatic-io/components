import { trigger } from "@prismatic-io/spectral";
import {
  createMsWebhookPerformFN,
  deleteSubscriptionTrigger,
  replaceSubscriptionOnDeploy,
} from "ms-utils";
import { createClient } from "../client";
import {
  MAX_MINUTES_EXPIRATION_USERS_GROUPS_SUBSCRIPTION,
  RENEWAL_EXPIRATION_MINUTES,
  SubscriptionResources,
  TriggerBranches,
} from "../constants";
import { userTriggerExamplePayload } from "../examplePayloads";
import { userTriggerInputs as inputs } from "../inputs/triggers";
import { addMinutesToDate, recreateSubscription } from "../util";

export const userTrigger = trigger({
  display: {
    label: "User Changes",
    description:
      "Receive user change notifications from Microsoft Entra ID. Automatically creates and manages a webhook subscription for users when the instance is deployed, and removes the subscription when the instance is deleted. Supports scheduled renewal to keep the subscription active.",
  },
  scheduleSupport: "valid",
  synchronousResponseSupport: "invalid",
  allowsBranching: true,
  inputs,
  staticBranchNames: [
    TriggerBranches.Notification,
    TriggerBranches.URLValidation,
    TriggerBranches.ScheduledRenewal,
  ],
  perform: createMsWebhookPerformFN({
    createClient,
    renewalExpirationMinutes: RENEWAL_EXPIRATION_MINUTES,
    maxRenewalMinutes: MAX_MINUTES_EXPIRATION_USERS_GROUPS_SUBSCRIPTION,
    recreateSubscription: recreateSubscription(SubscriptionResources.Users),
  }),
  examplePayload: userTriggerExamplePayload,
  webhookLifecycleHandlers: {
    create: async (
      context,
      { connection, changeType, expirationTriggerDateTime },
    ) => {
      const client = createClient(connection, context.debug.enabled);

      const expirationDateTime = expirationTriggerDateTime
        ? expirationTriggerDateTime
        : addMinutesToDate(new Date(), RENEWAL_EXPIRATION_MINUTES);

      const { crossFlowState } = await replaceSubscriptionOnDeploy(
        client,
        {
          resource: SubscriptionResources.Users,
          changeType,
          expirationDateTime,
        },
        context,
      );
      return { crossFlowState };
    },
    delete: async (context, { connection }) => {
      const client = createClient(connection, context.debug.enabled);

      await deleteSubscriptionTrigger(client, context);
    },
  },
});
