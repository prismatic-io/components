import { trigger } from "@prismatic-io/spectral";
import {
  createMsWebhookPerformFN,
  deleteSubscriptionTrigger,
  replaceSubscriptionOnDeploy,
} from "ms-utils";
import { createClient } from "../client";
import {
  MAX_MINUTES_EXPIRATION_USERS_GROUPS_SUBSCRIPTION,
  MISSING_CHANGE_TYPE_MESSAGE,
  RENEWAL_EXPIRATION_MINUTES,
  TriggerBranches,
} from "../constants";
import { resourceTriggerExamplePayload } from "../examplePayloads";
import { resourceTriggerInputs } from "../inputs";
import { getExpirationDate, recreateSubscription } from "../util";

export const resourceTrigger = trigger({
  display: {
    label: "Resource Change",
    description:
      "Receive resource change notifications from Microsoft Intune. Handles URL validation challenges automatically and manages webhook subscriptions on deploy and deletion. Supports scheduled renewal to keep the subscription active.",
  },
  scheduleSupport: "valid",
  synchronousResponseSupport: "invalid",
  allowsBranching: true,
  inputs: resourceTriggerInputs,
  staticBranchNames: [
    TriggerBranches.Notification,
    TriggerBranches.URLValidation,
    TriggerBranches.ScheduledRenewal,
  ],
  perform: createMsWebhookPerformFN({
    createClient,
    renewalExpirationMinutes: RENEWAL_EXPIRATION_MINUTES,
    maxRenewalMinutes: MAX_MINUTES_EXPIRATION_USERS_GROUPS_SUBSCRIPTION,
    recreateSubscription: recreateSubscription(),
  }),
  examplePayload: resourceTriggerExamplePayload,
  webhookLifecycleHandlers: {
    create: async (
      context,
      { connection, changeType, expirationDateTime, resource },
    ) => {
      if (!changeType?.length) {
        throw new Error(MISSING_CHANGE_TYPE_MESSAGE);
      }
      const client = createClient(connection, context.debug.enabled);

      const { crossFlowState } = await replaceSubscriptionOnDeploy(
        client,
        {
          resource,
          changeType: changeType.join(","),
          expirationDateTime: getExpirationDate(
            expirationDateTime,
            RENEWAL_EXPIRATION_MINUTES,
          ),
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
