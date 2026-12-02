import {
  type ActionContext,
  type Connection,
  type HttpResponse,
  type TriggerPayload,
  type TriggerResult,
  util,
} from "@prismatic-io/spectral";
import { getMondayClient } from "../client";
import {
  WEBHOOK_BRANCH_CHALLENGE,
  WEBHOOK_BRANCH_NOTIFICATION,
} from "../constants";
import CreateWebhookMutation from "../queries/createWebhook.gql";
import DeleteWebhookMutation from "../queries/deleteWebhook.gql";
import ListBoardWebhooksQuery from "../queries/listBoardWebhooks.gql";
import type {
  ChallengeRequest,
  CreateWebhookResponse,
  ListWebhooksResponse,
} from "../types";
import { verifyMondayJwt } from "./verifyMondayJwt";

const getBase64FromUrl = (url: string): string => {
  const lastPathSegmentMatch = url.match(/\/([^/]+)$/);
  return lastPathSegmentMatch ? lastPathSegmentMatch[1] : "";
};

export const onWebhookCreate = async (
  context: ActionContext,
  {
    connection,
    boardId,
    webhookEvent,
    webhookConfig,
  }: {
    connection: Connection;
    boardId: number;
    webhookEvent: string;
    webhookConfig?: object;
  },
): Promise<void> => {
  const client = getMondayClient(
    connection,
    context.debug.enabled,
    context.logger,
  );
  const webhookUrl = context.webhookUrls[context.flow.name];
  const stateKey = getBase64FromUrl(webhookUrl);
  const state = context.crossFlowState as Record<string, unknown>;

  const previousWebhookId = state[stateKey] as string | undefined;
  if (previousWebhookId) {
    context.logger.info(
      `Found existing webhook ${previousWebhookId}, deleting before re-creation.`,
    );
    try {
      await client.request(DeleteWebhookMutation, { id: previousWebhookId });
    } catch {
      context.logger.warn(
        `Failed to delete existing webhook ${previousWebhookId}. It may have already been deleted manually.`,
      );
    }
  }

  try {
    const variables = {
      board_id: boardId,
      url: webhookUrl,
      event: webhookEvent,
      config: webhookConfig ? JSON.stringify(webhookConfig) : undefined,
    };

    context.logger.info(
      `Creating webhook for board ${boardId} with event "${webhookEvent}".`,
    );

    const data = await client.request<CreateWebhookResponse>(
      CreateWebhookMutation,
      variables,
    );

    state[stateKey] = data.create_webhook.id;
    context.logger.info(
      `Webhook ${data.create_webhook.id} created successfully.`,
    );
  } catch (error) {
    context.logger.error(
      `Failed to create webhook for board ${boardId}: ${error}`,
    );
    throw error;
  }
};

export const onWebhookDelete = async (
  context: ActionContext,
  {
    connection,
    boardId,
  }: {
    connection: Connection;
    boardId: number;
  },
): Promise<void> => {
  const client = getMondayClient(
    connection,
    context.debug.enabled,
    context.logger,
  );
  const webhookUrl = context.webhookUrls[context.flow.name];
  const stateKey = getBase64FromUrl(webhookUrl);
  const state = context.crossFlowState as Record<string, unknown>;
  const storedWebhookId = state[stateKey] as string | undefined;

  if (storedWebhookId) {
    context.logger.info(`Deleting stored webhook ${storedWebhookId}.`);
    try {
      await client.request(DeleteWebhookMutation, { id: storedWebhookId });
      delete state[stateKey];
      context.logger.info(`Webhook ${storedWebhookId} deleted successfully.`);
    } catch (error) {
      context.logger.error(
        `Failed to delete webhook ${storedWebhookId}: ${error}`,
      );
      throw error;
    }
    return;
  }

  context.logger.info(
    `No stored webhook ID found. Searching board ${boardId} for webhooks matching the instance URL.`,
  );

  try {
    const data = await client.request<ListWebhooksResponse>(
      ListBoardWebhooksQuery,
      { board_id: boardId },
    );

    const webhooks = data.webhooks ?? [];

    for (const webhook of webhooks) {
      try {
        const config = JSON.parse(webhook.config || "{}");
        if (config.url === webhookUrl) {
          context.logger.info(
            `Found matching webhook ${webhook.id}, deleting.`,
          );
          await client.request(DeleteWebhookMutation, { id: webhook.id });
        }
      } catch {}
    }
  } catch (error) {
    context.logger.error(
      `Failed to list webhooks for board ${boardId}: ${error}`,
    );
    throw error;
  }
};

export const webhookPerform = async (
  context: ActionContext,
  payload: TriggerPayload,
  { signingSecret }: { signingSecret?: string },
): Promise<NonNullable<TriggerResult<true, TriggerPayload>>> => {
  const body = payload.body.data as ChallengeRequest;

  if (body?.challenge) {
    context.logger.info("Received challenge verification request.");
    const response: HttpResponse = {
      statusCode: 200,
      contentType: "application/json",
      body: JSON.stringify({ challenge: body.challenge }),
    };
    return {
      payload,
      response,
      branch: WEBHOOK_BRANCH_CHALLENGE,
    };
  }

  if (signingSecret && !context.isSimulatedTestExecution) {
    const headers = util.types.lowerCaseHeaders(payload.headers);
    try {
      verifyMondayJwt(headers.authorization, signingSecret);
    } catch (error) {
      const reason =
        error instanceof Error ? error.message : util.types.toString(error);
      context.logger.error(`Webhook signature verification failed: ${reason}.`);
      throw new Error(
        "Signature verification failed. Check the signing secret, and that the webhook was created with an OAuth token for the Monday.com app that owns it. The execution log has the reason.",
      );
    }
    context.logger.info("Webhook signature verified successfully.");
  }

  return {
    payload,
    branch: WEBHOOK_BRANCH_NOTIFICATION,
  };
};
