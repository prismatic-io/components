import { createPubSubClient, createClient as createGmailClient } from "../client";
import { ID_CONSTRAINTS_ERROR, ID_PATTERN } from "../constants";
import type {
  ManagedWatchState,
  PushNotificationWebhookCreateContext,
  PushNotificationWebhookCreateParams,
} from "../types";
import { buildPubSubResourceNames, createWatchFn, getBase64FromUrl } from "../util";
import { deleteStalePubSubResources } from "./deleteStalePubSubResources";

export const pushNotificationWebhookCreate = async (
  { logger, webhookUrls, flow, crossFlowState }: PushNotificationWebhookCreateContext,
  {
    connection,
    projectId,
    topicId,
    subscriptionId,
    userId,
    labelIds,
  }: PushNotificationWebhookCreateParams,
) => {
  if (!ID_PATTERN.test(topicId)) {
    const errorMessage = `Topic ID ${ID_CONSTRAINTS_ERROR}`;
    logger.error(errorMessage);
    throw new Error(errorMessage);
  }

  if (!ID_PATTERN.test(subscriptionId)) {
    const errorMessage = `Subscription ID ${ID_CONSTRAINTS_ERROR}`;
    logger.error(errorMessage);
    throw new Error(errorMessage);
  }

  const pubSubClient = await createPubSubClient(connection);
  const gmailClient = await createGmailClient(connection);

  const integrationFlowName = flow.name;
  const encodedId = getBase64FromUrl(webhookUrls[integrationFlowName]);

  const resourceNames = buildPubSubResourceNames(projectId, topicId, subscriptionId, encodedId);
  const { topicName, subscriptionName } = resourceNames;

  const previousState = crossFlowState[encodedId] as ManagedWatchState | undefined;

  try {
    const { data: topicData } = await pubSubClient.projects.topics.create({
      name: topicName,
    });

    logger.info(`Created topic: ${topicData.name}`);

    await pubSubClient.projects.topics.setIamPolicy({
      resource: topicName,
      requestBody: {
        policy: {
          bindings: [
            {
              role: "roles/pubsub.publisher",
              members: ["serviceAccount:gmail-api-push@system.gserviceaccount.com"],
            },
          ],
        },
      },
    });
    logger.info(`Set IAM policy for topic: ${topicName}`);
  } catch (error: unknown) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === 409) {
      logger.warn(`Skipping creation of topic because ${topicName} already exists.`);
    } else {
      logger.error(error);
      throw error;
    }
  }

  const pushEndpoint = webhookUrls[integrationFlowName];
  try {
    const { data: subscriptionData } = await pubSubClient.projects.subscriptions.create({
      name: subscriptionName,
      requestBody: {
        topic: topicName,
        pushConfig: {
          pushEndpoint,
        },
      },
    });
    logger.info(`Created subscription: ${subscriptionData.name}`);
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === 409) {
      logger.warn(`Skipping creation of subscription because ${subscriptionName} already exists.`);
    } else {
      logger.error(error);
      throw error;
    }
  }

  try {
    const watchData = await createWatchFn(gmailClient, userId, topicName, labelIds || []);
    logger.info(
      `Created Gmail watch for user ${userId}. ` +
        `HistoryId: ${watchData.historyId}, ` +
        `Expiration: ${watchData.expiration}`,
    );

    crossFlowState[encodedId] = {
      historyId: watchData.historyId,
      topicName,
      subscriptionName,
    };
  } catch (error) {
    logger.error(error);
    throw error;
  }

  await deleteStalePubSubResources(pubSubClient, logger, previousState, resourceNames);
};
