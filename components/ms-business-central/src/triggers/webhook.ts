import { type HttpResponse, trigger, util } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { webhookExamplePayload } from "../examplePayloads";
import { webhookInputs } from "../inputs";
import {
  createSubscriptionFn,
  deleteAllSubscriptionsFn,
  renewSubscriptionsFn,
  replaceSubscriptionsFn,
} from "../utils";

export const webhook = trigger({
  display: {
    label: "Managed Subscription Events",
    description:
      "Automatically registers and manages webhook subscriptions for resource changes in Business Central. Supports scheduled renewal to keep the subscription active.",
  },
  scheduleSupport: "valid",
  synchronousResponseSupport: "valid",
  allowsBranching: true,
  inputs: webhookInputs,
  examplePayload: webhookExamplePayload,
  staticBranchNames: ["Notification", "URL Validation", "Scheduled Renewal"],
  perform: async (context, payload, { connection, resource }) => {
    const rawValidationToken = payload.queryParameters?.validationToken;
    const validationToken = util.types.toString(rawValidationToken);

    const response: HttpResponse = {
      statusCode: 200,
      contentType: "text/plain",
      body: validationToken,
    };

    if (validationToken) {
      return { payload, response, branch: "URL Validation" };
    }

    const invokeType = util.types.lowerCaseHeaders(payload.headers)["prismatic-invoke-type"];
    if (invokeType === "Scheduled") {
      const notificationUrl = context.webhookUrls[context.flow.name];
      const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
      const renewed = await renewSubscriptionsFn(client, notificationUrl, resource);
      if (renewed.length === 0) {
        await createSubscriptionFn(client, notificationUrl, resource);
        context.logger.info("No subscription left to renew for this flow; created one");
      } else {
        context.logger.info(`Renewed ${renewed.length} subscription(s)`);
      }
      return { payload, response, branch: "Scheduled Renewal" };
    }

    return { payload, response, branch: "Notification" };
  },
  webhookLifecycleHandlers: {
    create: async (context, { resource, connection }) => {
      const notificationUrl = context.webhookUrls[context.flow.name];
      const client = getMsBusinessCentralClient(connection, context, true);
      await replaceSubscriptionsFn(client, notificationUrl, resource);
    },
    delete: async (context, { connection }) => {
      const notificationUrl = context.webhookUrls[context.flow.name];
      const client = getMsBusinessCentralClient(connection, context, true);
      const subscriptionsToRemove = await deleteAllSubscriptionsFn(
        client,
        new Set([notificationUrl]),
      );
      context.logger.info(
        `Removed ${subscriptionsToRemove.length} subscriptions from Microsoft Dynamics 365 Business Central`,
      );
    },
  },
});
