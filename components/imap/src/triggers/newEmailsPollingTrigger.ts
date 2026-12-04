import { pollingTrigger } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { DEFAULT_BATCH_SIZE } from "../constants";
import { newEmailsPollingTriggerExamplePayload } from "../examplePayloads";
import { newEmailsPollingTriggerInputs } from "../inputs/triggers";
import type {
  ImapChangesObject,
  ImapPollingState,
  ImapRecordChange,
} from "../types";
import {
  fetchMessagesFromUid,
  findLookBackStartUid,
  markMessagesAsRead,
  nextUidNext,
  readMailboxCursor,
  resolveImapRecordChanges,
  toEmailRecords,
} from "../util";

export const newEmailsPollingTrigger = pollingTrigger({
  display: {
    label: "New Emails",
    description:
      "Retrieves existing and new emails for a specified IMAP mailbox. Load history once, check for changes on a schedule, or both.",
  },
  inputs: newEmailsPollingTriggerInputs,
  triggerResolverSupport: "valid",
  batchConfig: { batchSize: DEFAULT_BATCH_SIZE },
  triggerResolver: {
    resolveItems: (_context, { payload }): ImapRecordChange[] =>
      resolveImapRecordChanges(payload.body.data as ImapChangesObject),
  },
  perform: async (
    context,
    payload,
    { connection, fetchContent, mailbox, markAsRead, lookBackDate },
  ) => {
    const now = new Date().toISOString();
    const noChanges = {
      payload: { ...payload, body: { data: [] } },
      polledNoChanges: true,
    };
    const client = createClient(connection, context.debug.enabled);
    await client.connect();

    try {
      const { uidNext, uidValidity } = await readMailboxCursor(client, mailbox);
      const state = context.polling.getState() as ImapPollingState;
      const seed = { lastUidNext: uidNext, uidValidity, lastPolledAt: now };
      const isFirstPoll =
        !state.lastUidNext || state.uidValidity !== uidValidity;

      if (isFirstPoll && !lookBackDate) {
        context.polling.setState(seed);
        return noChanges;
      }

      if (
        !isFirstPoll &&
        state.lastUidNext !== undefined &&
        uidNext <= state.lastUidNext
      ) {
        context.polling.setState({ ...state, lastPolledAt: now });
        return noChanges;
      }

      await client.getMailboxLock(mailbox);

      const startUid = isFirstPoll
        ? await findLookBackStartUid(client, lookBackDate)
        : state.lastUidNext;
      if (startUid === undefined) {
        context.polling.setState(seed);
        return noChanges;
      }

      const messages = await fetchMessagesFromUid(
        client,
        startUid,
        fetchContent,
      );
      const emails = await toEmailRecords(messages, fetchContent);
      if (markAsRead) await markMessagesAsRead(client, messages);

      context.polling.setState({
        ...seed,
        lastUidNext: nextUidNext(uidNext, messages),
      });
      return {
        payload: { ...payload, body: { data: emails } },
        polledNoChanges: emails.length === 0,
      };
    } finally {
      client.close();
    }
  },
  examplePayload: newEmailsPollingTriggerExamplePayload,
});
