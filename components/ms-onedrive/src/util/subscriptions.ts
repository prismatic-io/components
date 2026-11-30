import { type ActionContext, util } from "@prismatic-io/spectral";
import type { HttpClient } from "@prismatic-io/spectral/http";
import {
  createSubscriptionFN,
  deleteSubscriptionByIdFN,
  type GraphSubscription,
  getBase64FromUrl,
  listAllSubscriptionsFN,
  SUBSCRIPTION_ID_SEPARATOR,
  UNDELETED_SUBSCRIPTIONS_KEY_SUFFIX,
} from "ms-utils";
import type {
  DriveSubscriptionParams,
  LifecycleNotification,
  WebhookNotification,
} from "../types";

export const isLifecycleNotification = (
  notification: WebhookNotification | LifecycleNotification,
): notification is LifecycleNotification => "lifecycleEvent" in notification;

export const notificationsWithClientState = <
  T extends { clientState?: string | null },
>(
  notifications: T[],
  expectedClientState: string | undefined,
): T[] =>
  expectedClientState
    ? notifications.filter(
        ({ clientState }) => clientState === expectedClientState,
      )
    : notifications;

export const createDriveSubscription = async (
  client: HttpClient,
  context: ActionContext,
  { resource, changeType, clientState }: DriveSubscriptionParams,
  expirationDateTime: string,
  allowDuplicates = false,
): Promise<GraphSubscription> => {
  const notificationUrl = context.webhookUrls[context.flow.name];
  const subscription = await createSubscriptionFN(
    client,
    {
      resource,
      changeType,
      notificationUrl,
      expirationDateTime,
      clientState,
      allowDuplicates,
      customBody: { lifecycleNotificationUrl: notificationUrl },
    },
    context,
  );

  context.logger.info(
    `Graph subscription ${subscription.id} serves flow ${context.flow.name} (${context.flow.id})`,
  );

  return subscription;
};

export const replaceDriveSubscription = async (
  client: HttpClient,
  context: ActionContext,
  params: DriveSubscriptionParams,
  expirationDateTime: string,
): Promise<Record<string, unknown>> => {
  const webhookUrl = context.webhookUrls[context.flow.name];
  const flowKey = getBase64FromUrl(webhookUrl);
  const undeletedKey = `${flowKey}${UNDELETED_SUBSCRIPTIONS_KEY_SUFFIX}`;

  const subscription = await createDriveSubscription(
    client,
    context,
    params,
    expirationDateTime,
    true,
  );

  let listedIds: string[] = [];
  let listed = false;
  try {
    listedIds = (await listAllSubscriptionsFN(client))
      .filter(({ notificationUrl }) => notificationUrl === webhookUrl)
      .map(({ id }) => util.types.toString(id));
    listed = true;
  } catch (error) {
    context.logger.warn(
      `Could not list Graph subscriptions to replace the previous one: ${error}. The instance delete retries the cleanup.`,
    );
  }
  const storedIds = [
    util.types.toString(context.crossFlowState[flowKey]),
    ...util.types
      .toString(context.crossFlowState[undeletedKey])
      .split(SUBSCRIPTION_ID_SEPARATOR),
  ];
  const staleIds = [...new Set([...listedIds, ...storedIds])].filter(
    (id) => id && id !== subscription.id,
  );

  const results = await Promise.allSettled(
    staleIds.map((id) => deleteSubscriptionByIdFN(client, id)),
  );
  const failed = staleIds.filter(
    (id, index) =>
      results[index].status === "rejected" &&
      (!listed || listedIds.includes(id)),
  );
  for (const id of failed) {
    context.logger.warn(
      `Could not delete the previous Graph subscription ${id}; the instance delete retries it.`,
    );
  }
  context.logger.info(
    `Replaced ${staleIds.length - failed.length} previous Graph subscription(s) with ${subscription.id}`,
  );

  return {
    [flowKey]: subscription.id,
    [undeletedKey]: failed.join(SUBSCRIPTION_ID_SEPARATOR),
  };
};
