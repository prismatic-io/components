import type { HttpClient } from "@prismatic-io/spectral/http";
import { MAX_POLL_PAGES, POLL_RESOURCE_CONFIG } from "../constants";
import type {
  BusinessCentralRecord,
  MultipleItemsResponse,
  PollingChangesObject,
  PollingRecordChange,
  PollingState,
  PollingStream,
} from "../types";

export const pollResourceModel = Object.entries(POLL_RESOURCE_CONFIG).map(([value, { label }]) => ({
  value,
  label,
}));

export const fetchAllPagedSince = async (
  client: HttpClient,
  initialPath: string,
  initialParams: Record<string, unknown>,
  resumeLink?: string,
): Promise<{ records: BusinessCentralRecord[]; truncated: boolean; nextLink?: string }> => {
  const records: BusinessCentralRecord[] = [];
  const { data: firstPage } = resumeLink
    ? await client.get<MultipleItemsResponse<BusinessCentralRecord[]>>(resumeLink)
    : await client.get<MultipleItemsResponse<BusinessCentralRecord[]>>(initialPath, {
        params: initialParams,
      });
  records.push(...(firstPage.value ?? []));
  let nextLink = firstPage["@odata.nextLink"];
  let pages = 1;
  while (nextLink && pages < MAX_POLL_PAGES) {
    const { data: page } =
      await client.get<MultipleItemsResponse<BusinessCentralRecord[]>>(nextLink);
    records.push(...(page.value ?? []));
    nextLink = page["@odata.nextLink"];
    pages++;
  }
  return { records, truncated: nextLink !== undefined && nextLink !== "", nextLink };
};

export const resolvePollingStart = (
  state: PollingState | undefined,
  lookBackDate: string | undefined,
  now: string,
): { since: string; isBackfill: boolean } => ({
  since: state?.lastPolledAt ?? (lookBackDate || now),
  isBackfill:
    state?.backfillActive === true ||
    (!state?.lastPolledAt && lookBackDate !== undefined && lookBackDate !== ""),
});

export const resolvePollingStream = (
  state: PollingState | undefined,
  query: string,
  now: string,
): PollingStream =>
  state?.nextLink && state.streamStartedAt && state.streamQuery === query
    ? { streamStartedAt: state.streamStartedAt, nextLink: state.nextLink }
    : { streamStartedAt: now };

export const nextPollingState = (
  round: { lastPolledAt: string; stream: PollingStream; query: string; isBackfill: boolean },
  nextLink: string | undefined,
): PollingState =>
  nextLink
    ? {
        lastPolledAt: round.lastPolledAt,
        nextLink,
        streamStartedAt: round.stream.streamStartedAt,
        streamQuery: round.query,
        ...(round.isBackfill ? { backfillActive: true } : {}),
      }
    : { lastPolledAt: round.stream.streamStartedAt };

export const resolveRecordChanges = (
  data: PollingChangesObject | undefined,
): PollingRecordChange[] => {
  const changesObject = data ?? {};
  return [
    ...(changesObject.created ?? []).map(
      (record): PollingRecordChange => ({ changeType: "created", record }),
    ),
    ...(changesObject.updated ?? []).map(
      (record): PollingRecordChange => ({ changeType: "updated", record }),
    ),
  ];
};
