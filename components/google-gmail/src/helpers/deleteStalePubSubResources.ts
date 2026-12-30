import type { ActionLogger } from "@prismatic-io/spectral";
import type { createPubSubClient } from "../client";
import type { ManagedWatchState, PubSubResourceNames } from "../types";

type PubSubClient = Awaited<ReturnType<typeof createPubSubClient>>;

export const deleteStalePubSubResources = async (
  pubSubClient: PubSubClient,
  logger: ActionLogger,
  stored: ManagedWatchState | undefined,
  current: PubSubResourceNames,
): Promise<void> => {
  const staleSubscription = stored?.subscriptionName;
  if (staleSubscription && staleSubscription !== current.subscriptionName) {
    try {
      await pubSubClient.projects.subscriptions.delete({ subscription: staleSubscription });
      logger.info(`Deleted previous subscription: ${staleSubscription}`);
    } catch (error) {
      logger.warn(`Could not delete previous subscription ${staleSubscription}: ${error}`);
    }
  }

  const staleTopic = stored?.topicName;
  if (staleTopic && staleTopic !== current.topicName) {
    try {
      await pubSubClient.projects.topics.delete({ topic: staleTopic });
      logger.info(`Deleted previous topic: ${staleTopic}`);
    } catch (error) {
      logger.warn(`Could not delete previous topic ${staleTopic}: ${error}`);
    }
  }
};
