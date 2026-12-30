import type { ActionLogger } from "@prismatic-io/spectral";
import { CHANGE_LIST_KIND, FIRST_RUN_LOG_MESSAGE } from "../constants";
import type {
  BackfillCursor,
  ChangesPaginationState,
  ChangesPollingState,
  ChangesSource,
  ListChange,
  ListChangesResponse,
  PollRound,
} from "../types";
import { cleanStringInput } from "./clean";
import { fetchBackfillPage, fetchChangesPage, fetchStartPageToken } from "./records";

const buildBackfillChangeList = (
  changes: ListChange[],
  backfill: BackfillCursor,
  nextPageToken?: string,
): ListChangesResponse => {
  const data: ListChangesResponse = { kind: CHANGE_LIST_KIND, changes };
  if (nextPageToken) {
    data.nextPageToken = nextPageToken;
  } else {
    data.newStartPageToken = backfill.startPageToken;
  }
  return data;
};

export const readBackfillRound = async (
  { client, driveId }: ChangesSource,
  backfill: BackfillCursor,
  pageToken?: string,
): Promise<PollRound> => {
  const { changes, nextPageToken } = await fetchBackfillPage(client, {
    modifiedAfter: backfill.modifiedAfter,
    driveId,
    pageToken,
  });
  const data = buildBackfillChangeList(changes, backfill, nextPageToken);

  if (nextPageToken) {
    return {
      data,
      pollingState: { backfill, backfillPageToken: nextPageToken },
      nextState: { pageToken: nextPageToken, backfill },
      noChanges: false,
    };
  }

  return {
    data,
    pollingState: {},
    cursor: backfill.startPageToken,
    noChanges: changes.length === 0,
  };
};

const readChangesRound = async (
  { client, driveId }: ChangesSource,
  pageToken: string,
  isBatching: boolean,
): Promise<PollRound> => {
  const data = await fetchChangesPage(client, { pageToken, driveId });

  if (data.nextPageToken) {
    return {
      data,
      cursor: isBatching ? pageToken : data.nextPageToken,
      nextState: { pageToken: data.nextPageToken },
      noChanges: false,
    };
  }

  return {
    data,
    cursor: cleanStringInput(data.newStartPageToken),
    noChanges: (data.changes?.length ?? 0) === 0,
  };
};

export const readFirstRound = async (
  source: ChangesSource,
  lookBackDate: string | undefined,
  logger: ActionLogger,
): Promise<PollRound> => {
  const startPageToken = await fetchStartPageToken(source.client, source.driveId);

  if (lookBackDate) {
    return readBackfillRound(source, { modifiedAfter: lookBackDate, startPageToken });
  }

  logger.info(FIRST_RUN_LOG_MESSAGE);
  return {
    data: { kind: CHANGE_LIST_KIND, newStartPageToken: startPageToken, changes: [] },
    cursor: startPageToken,
    noChanges: true,
  };
};

export const readResumedRound = (
  source: ChangesSource,
  isBatching: boolean,
  incoming: ChangesPaginationState | undefined,
  state: ChangesPollingState,
  storedToken: string,
): Promise<PollRound> | undefined => {
  if (incoming?.backfill) {
    return readBackfillRound(source, incoming.backfill, incoming.pageToken);
  }
  if (incoming) {
    return readChangesRound(source, incoming.pageToken, isBatching);
  }
  if (state.backfill) {
    return readBackfillRound(source, state.backfill, state.backfillPageToken);
  }
  if (storedToken) {
    return readChangesRound(source, storedToken, isBatching);
  }
  return undefined;
};
