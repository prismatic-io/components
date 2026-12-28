import type { HttpClient } from "@prismatic-io/spectral/http";
import { MAX_PAGE_SIZE, PollResource, SECONDS_PER_DAY } from "../constants";
import type {
  IntercomRecord,
  Pages,
  PollingChangesObject,
  PollingRecordChange,
  PollingState,
  PollWindow,
} from "../types";
import { paginateRecords } from "./pagination";

const searchContactsSince = async (
  client: HttpClient,
  lastPolledUnix: number,
): Promise<IntercomRecord[]> => {
  const query = {
    operator: "AND",
    value: [{ field: "updated_at", operator: ">", value: lastPolledUnix }],
  };

  const allContacts: IntercomRecord[] = [];
  let startingAfter: string | undefined;
  let hasMore = true;

  while (hasMore) {
    const { data } = await client.post<{
      data: IntercomRecord[];
      pages: Pages;
    }>("/contacts/search", {
      query,
      pagination: {
        per_page: MAX_PAGE_SIZE,
        starting_after: startingAfter,
      },
    });
    allContacts.push(...(data.data ?? []));
    startingAfter = data.pages?.next?.starting_after;
    hasMore = !!startingAfter;
  }

  return allContacts;
};

const fetchAllCompanies = async (
  client: HttpClient,
): Promise<IntercomRecord[]> => {
  const { data } = await paginateRecords<IntercomRecord>(
    client,
    undefined,
    true,
    "/companies",
  );
  return data;
};

const filterByUnixTimestamp = (
  records: IntercomRecord[],
  lastPolledUnix: number,
): { created: IntercomRecord[]; updated: IntercomRecord[] } => {
  const created: IntercomRecord[] = [];
  const updated: IntercomRecord[] = [];

  for (const record of records) {
    if (record.created_at > lastPolledUnix) {
      created.push(record);
    } else if (record.updated_at > lastPolledUnix) {
      updated.push(record);
    }
  }

  return { created, updated };
};

const toUnixSeconds = (iso: string): number =>
  Math.floor(new Date(iso).getTime() / 1000);

export const resolvePollWindow = (
  state: PollingState | undefined,
  lookBackDate: string | undefined,
  now: string,
): PollWindow => {
  if (state?.lastPolledAt) {
    const lastPolledUnix = toUnixSeconds(state.lastPolledAt);
    return {
      lastPolledUnix,
      searchSinceUnix: lastPolledUnix,
      isBackfill: false,
    };
  }
  if (lookBackDate) {
    const lookBackUnix = toUnixSeconds(lookBackDate);
    return {
      lastPolledUnix: lookBackUnix - 1,
      searchSinceUnix: lookBackUnix - SECONDS_PER_DAY,
      isBackfill: true,
    };
  }
  const nowUnix = toUnixSeconds(now);
  return {
    lastPolledUnix: nowUnix,
    searchSinceUnix: nowUnix,
    isBackfill: false,
  };
};

export const fetchChangedRecords = async (
  client: HttpClient,
  resourceType: string,
  window: PollWindow,
  { showNew, showUpdated }: { showNew: boolean; showUpdated: boolean },
): Promise<PollingChangesObject> => {
  const records =
    resourceType === PollResource.CONTACTS
      ? await searchContactsSince(client, window.searchSinceUnix)
      : await fetchAllCompanies(client);
  const { created, updated } = filterByUnixTimestamp(
    records,
    window.lastPolledUnix,
  );
  return {
    created: window.isBackfill || showNew ? created : [],
    updated: window.isBackfill || showUpdated ? updated : [],
  };
};

export const resolvePollingRecordChanges = (
  data: PollingChangesObject | undefined,
): PollingRecordChange[] => {
  const changesObject = data ?? { created: [], updated: [] };
  return [
    ...(changesObject.created ?? []).map(
      (record): PollingRecordChange => ({ changeType: "created", record }),
    ),
    ...(changesObject.updated ?? []).map(
      (record): PollingRecordChange => ({ changeType: "updated", record }),
    ),
  ];
};
