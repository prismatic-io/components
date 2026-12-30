import { createPubSubClient } from "../client";
import type {
  ManagedWatchState,
  PushNotificationWebhookDeleteContext,
  PushNotificationWebhookDeleteParams,
} from "../types";
import { buildPubSubResourceNames, getBase64FromUrl } from "../util";
import { deleteStalePubSubResources } from "./deleteStalePubSubResources";

export const pushNotificationWebhookDelete = async (
  { logger, webhookUrls, flow, crossFlowState }: PushNotificationWebhookDeleteContext,
  { connection, projectId, topicId, subscriptionId }: PushNotificationWebhookDeleteParams,
) => {
  const pubSubClient = await createPubSubClient(connection);

  const integrationFlowName = flow.name;
  const encodedId = getBase64FromUrl(webhookUrls[integrationFlowName]);
  const resourceNames = buildPubSubResourceNames(projectId, topicId, subscriptionId, encodedId);
  const { topicName, subscriptionName } = resourceNames;
  const stored = crossFlowState[encodedId] as ManagedWatchState | undefined;

  await deleteStalePubSubResources(pubSubClient, logger, stored, resourceNames);
  if (stored) {
    crossFlowState[encodedId] = { historyId: stored.historyId };
  }

  try {
    await pubSubClient.projects.subscriptions.delete({
      subscription: subscriptionName,
    });
    logger.info(`Deleted subscription: ${subscriptionName}`);
  } catch (error: unknown) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === 404) {
      logger.warn(`Subscription ${subscriptionName} was already deleted or does not exist`);
    } else {
      logger.error(`Failed to delete subscription: ${error}`);
    }
  }

  try {
    await pubSubClient.projects.topics.delete({
      topic: topicName,
    });
    logger.info(`Deleted topic: ${topicName}`);
  } catch (error: unknown) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === 404) {
      logger.warn(`Topic ${topicName} was already deleted or does not exist`);
    } else {
      logger.error(`Failed to delete topic: ${error}`);
      throw error;
    }
  }
};
