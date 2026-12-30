import type { ActionLogger, Connection, FlowAttributes } from "@prismatic-io/spectral";

export interface PushNotificationWebhookCreateContext {
  crossFlowState: Record<string, unknown>;
  logger: ActionLogger;
  webhookUrls: Record<string, string>;
  flow: FlowAttributes;
}

export interface PushNotificationWebhookCreateParams {
  connection: Connection;
  projectId: string;
  topicId: string;
  subscriptionId: string;
  userId: string;
  labelIds: string[];
}
