import { listAllHistory, listAllMessages } from "../util";
import { createClient } from "../client";
import type { ActionContext, PollingContext, TriggerPayload } from "@prismatic-io/spectral";
import type { PollChangesTriggerParams, PollChangesTriggerState } from "../types";
import { getStartHistoryId } from "./getStartHistoryId";
import type { gmail_v1 } from "@googleapis/gmail";
import { getMessagesDetails } from "./getMessagesDetails";

export const pollChangesTriggerPerform = async (
  { polling, logger, debug }: ActionContext & PollingContext,
  payload: TriggerPayload,
  { connection, userId, labelId, getMessageDetails, lookBackDate }: PollChangesTriggerParams,
) => {
  const client = await createClient(connection);
  let polledNoChanges = true;
  let reSyncRequired = false;
  const mailboxEmptyMessage = "No start history ID found to start polling, is your mailbox empty?";
  const pollState = polling.getState() as PollChangesTriggerState;
  const newLastPolledAt = new Date().toISOString();

  const isFirstPoll = !pollState.historyId;

  if (isFirstPoll && lookBackDate) {
    const epoch = Math.floor(new Date(lookBackDate).getTime() / 1000);
    const labelIds = labelId ? [labelId] : undefined;

    const currentHistoryId = await getStartHistoryId(client, userId);

    const listResult = await listAllMessages(
      client,
      { userId, q: `after:${epoch}`, labelIds },
      true,
      getMessageDetails,
    );

    const listedMessages = listResult.messages ?? [];
    let messages: gmail_v1.Schema$Message[] = listedMessages;
    if (getMessageDetails) {
      const detailedMessages = await getMessagesDetails(
        client,
        listedMessages,
        userId,
        debug.enabled,
        logger,
      );
      messages = listedMessages.map((message, index) => ({
        ...message,
        message: detailedMessages[index],
      }));
    }

    polling.setState({
      historyId: currentHistoryId,
      lastPolledAt: newLastPolledAt,
    } as PollChangesTriggerState);

    if (messages.length === 0) {
      return {
        payload: { ...payload, body: { data: { history: [], historyId: currentHistoryId } } },
        polledNoChanges: true,
      };
    }

    const syntheticHistory = messages.map((message) => ({
      id: message.id,
      messages: [message],
    }));

    return {
      payload: {
        ...payload,
        body: { data: { history: syntheticHistory, historyId: currentHistoryId } },
      },
      polledNoChanges: false,
    };
  }

  let startHistoryId = pollState.historyId;
  if (!startHistoryId) {
    startHistoryId = await getStartHistoryId(client, userId);
    if (!startHistoryId) {
      if (debug.enabled) {
        logger.warn(mailboxEmptyMessage);
      }
      return Promise.resolve({
        payload,
        polledNoChanges: true,
      });
    }
  }

  let data: gmail_v1.Schema$ListHistoryResponse;
  try {
    const { nextPageToken: _, ...restData } = await listAllHistory(
      client,
      {
        userId,
        startHistoryId,
        labelId,
      },
      true,
    );

    data = restData;
  } catch (e) {
    const error = e as { code: number; message: string };

    if (error.code === 404) {
      if (debug.enabled) {
        logger.error(error.message);
        logger.warn("Start history ID is no longer valid, retrieving new start history ID");
      }
      reSyncRequired = true;
      startHistoryId = await getStartHistoryId(client, userId);

      if (!startHistoryId) {
        if (debug.enabled) {
          logger.warn(mailboxEmptyMessage);
        }
        return Promise.resolve({
          payload,
          polledNoChanges: true,
        });
      }

      const { nextPageToken: _, ...restData } = await listAllHistory(
        client,
        {
          userId,
          startHistoryId,
          labelId,
        },
        true,
      );
      data = restData;
    } else {
      throw error;
    }
  }

  if (getMessageDetails) {
    if ((data.history ?? []).length > 0) {
      const newHistory = [];

      for (const history of data.history ?? []) {
        const detailedMessages = await getMessagesDetails(
          client,
          history.messages ?? [],
          userId,
          debug.enabled,
          logger,
        );
        const { messages: _, ...historyWithoutMessages } = history;
        newHistory.push({
          ...historyWithoutMessages,
          messages: (history.messages ?? []).map((message, index) => ({
            ...message,
            message: detailedMessages[index],
          })),
        });
      }
      data = { history: newHistory, historyId: data.historyId };
    }
  }
  if ((data.history ?? []).length > 0) {
    polledNoChanges = false;
  }
  let lastPolledAt = pollState.lastPolledAt;
  if (!lastPolledAt || reSyncRequired) {
    lastPolledAt = newLastPolledAt;
  }
  logger.debug(`Polling for changes from ${lastPolledAt} to ${newLastPolledAt}`);

  polling.setState({
    historyId: data.historyId,
    lastPolledAt: newLastPolledAt,
  } as PollChangesTriggerState);
  return Promise.resolve({
    payload: { ...payload, body: { data } },
    polledNoChanges,
  });
};
