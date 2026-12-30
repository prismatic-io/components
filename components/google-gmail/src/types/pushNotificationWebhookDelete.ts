import type { ActionLogger, Connection, FlowAttributes } from "@prismatic-io/spectral";

export interface PushNotificationWebhookDeleteContext {
  crossFlowState: Record<string, unknown>;
  logger: ActionLogger;
  webhookUrls: Record<string, string>;
  flow: FlowAttributes;
}

export interface PushNotificationWebhookDeleteParams {
  connection: Connection;
  projectId: string;
  topicId: string;
  subscriptionId: string;
}
