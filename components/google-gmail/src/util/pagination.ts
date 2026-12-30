import { gmail_v1 } from "@googleapis/gmail";
import { MAX_HISTORY_ITEMS_PER_REQUEST, MAX_MESSAGES_PER_REQUEST } from "../constants";

import Gmail = gmail_v1.Gmail;

export const listAllMessages = async (
  client: Gmail,
  params: gmail_v1.Params$Resource$Users$Messages$List,
  fetchAll: boolean,
  addMetadata: boolean,
): Promise<gmail_v1.Schema$ListMessagesResponse> => {
  let allMessages: gmail_v1.Schema$Message[] = [];
  let nextPageToken: string | undefined;
  let resultSizeEstimate = 0;

  if (fetchAll) {
    params.pageToken = undefined;
    params.maxResults = MAX_MESSAGES_PER_REQUEST;
  }

  do {
    const { data } = await client.users.messages.list(params);
    nextPageToken = data.nextPageToken ?? undefined;
    resultSizeEstimate = data.resultSizeEstimate ?? 0;
    if (data.messages && data.messages.length > 0) {
      allMessages.push(...data.messages);
    }

    params.pageToken = nextPageToken;
  } while (fetchAll && nextPageToken);

  if (addMetadata) {
    allMessages = await Promise.all(
      allMessages.map(async (message) => {
        const { data } = await client.users.messages.get({
          id: message.id ?? undefined,
          format: "metadata",
          userId: params.userId,
        });
        return data;
      }),
    );
  }

  return {
    messages: allMessages,
    nextPageToken,
    resultSizeEstimate: fetchAll ? allMessages.length : resultSizeEstimate,
  };
};

export const listAllHistory = async (
  client: Gmail,
  params: gmail_v1.Params$Resource$Users$History$List,
  fetchAll: boolean,
): Promise<gmail_v1.Schema$ListHistoryResponse> => {
  const allHistory: gmail_v1.Schema$History[] = [];
  let nextPageToken: string | undefined;
  let historyId: string | undefined;

  if (fetchAll) {
    params.pageToken = undefined;
    params.maxResults = MAX_HISTORY_ITEMS_PER_REQUEST;
  }

  do {
    const { data } = await client.users.history.list(params);
    nextPageToken = data.nextPageToken ?? undefined;
    historyId = data.historyId ?? undefined;
    if (data.history && data.history.length > 0) {
      allHistory.push(...data.history);
    }

    params.pageToken = nextPageToken;
  } while (fetchAll && nextPageToken);

  return {
    history: allHistory,
    nextPageToken,
    historyId,
  };
};
