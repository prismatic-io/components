import type { ActionContext } from "@prismatic-io/spectral";
import nock from "nock";
import { vi } from "vitest";
import { MAX_BATCHED_PAGE_SIZE } from "../constants";
import { newOrUpdatedAlertsExamplePayload } from "../examplePayloads";
import {
  createPollingHarness,
  FALCON_BASE,
  invokePollingTrigger,
  type PolledResult,
  testConnection,
} from "../testHelpers";
import type {
  FalconChangesObject,
  FalconPolledRecord,
  FalconRecordChange,
} from "../types";
import { newOrUpdatedAlerts } from "./newOrUpdatedAlerts";
import { getAlertsExamplePayload } from "../examplePayloads";

const alertExample = getAlertsExamplePayload.data.resources[0] as Record<
  string,
  string
>;

const QUERY_PATH = "/alerts/queries/alerts/v2";
const ENTITIES_PATH = "/alerts/entities/alerts/v2";

const alert = (
  compositeId: string,
  updatedTimestamp: string,
  createdTimestamp = updatedTimestamp,
) => ({
  ...alertExample,
  composite_id: compositeId,
  created_timestamp: createdTimestamp,
  updated_timestamp: updatedTimestamp,
});

const defaultParams = {
  connection: testConnection,
  lookBackDate: "",
  filter: undefined,
  showNewRecords: true,
  showUpdatedRecords: true,
  includeHidden: false,
  recordsPerPoll: undefined,
};

const mockPoll = (
  records: FalconPolledRecord[],
  onQuery?: (query: Record<string, string>) => void,
) => {
  nock(FALCON_BASE)
    .get(QUERY_PATH)
    .query((actual) => {
      onQuery?.(actual as Record<string, string>);
      return true;
    })
    .reply(200, {
      resources: records.map((record) => String(record.composite_id)),
    });

  if (records.length > 0) {
    nock(FALCON_BASE).post(ENTITIES_PATH).reply(200, { resources: records });
  }
};

const changesOf = (result: PolledResult): FalconChangesObject =>
  result.payload.body.data as FalconChangesObject;

const mockQuery = (
  ids: string[],
  onQuery?: (query: Record<string, string>) => void,
) =>
  nock(FALCON_BASE)
    .get(QUERY_PATH)
    .query((actual) => {
      onQuery?.(actual as Record<string, string>);
      return true;
    })
    .reply(200, { resources: ids });

const mockEntities = (records: FalconPolledRecord[]) =>
  nock(FALCON_BASE).post(ENTITIES_PATH).reply(200, { resources: records });

const emittedIds = (result: PolledResult): unknown[] => [
  ...(changesOf(result).createdRecords ?? []).map((r) => r.composite_id),
  ...(changesOf(result).updatedRecords ?? []).map((r) => r.composite_id),
];

afterEach(() => {
  nock.cleanAll();
  vi.useRealTimers();
});

describe("newOrUpdatedAlerts initial sync", () => {
  test("starts from the horizon with no backfill and stores that start when the Look-back Date is empty", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-08-31T12:00:00.000Z"));
    const harness = createPollingHarness();
    let filter = "";

    mockPoll([], (query) => {
      filter = query.filter;
    });

    const { result } = await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      defaultParams,
    );

    expect(filter).toBe(
      "updated_timestamp:>='2026-08-31T11:58:00.000Z'+updated_timestamp:<='2026-08-31T11:58:00.000Z'",
    );
    expect(result.polledNoChanges).toBe(true);
    expect(harness.store.state).toEqual({
      watermark: "2026-08-31T11:58:00.000Z",
      boundaryIds: [],
      backfillActive: false,
    });
  });

  test("floors the horizon start to whole seconds so an alert stamped in that second is not skipped", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-08-31T12:00:00.600Z"));
    const harness = createPollingHarness();
    let filter = "";

    mockPoll([], (query) => {
      filter = query.filter;
    });

    await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      defaultParams,
    );

    expect(filter).toBe(
      "updated_timestamp:>='2026-08-31T11:58:00.000Z'+updated_timestamp:<='2026-08-31T11:58:00.000Z'",
    );
    expect(harness.store.state).toEqual({
      watermark: "2026-08-31T11:58:00.000Z",
      boundaryIds: [],
      backfillActive: false,
    });
  });

  test("starts from the Look-back Date and appends a user filter", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-08-31T12:00:00.000Z"));
    const harness = createPollingHarness();
    let filter = "";

    mockPoll([alert("alert-1", "2026-08-31T11:00:00Z")], (query) => {
      filter = query.filter;
    });

    await invokePollingTrigger(newOrUpdatedAlerts, harness.context, {
      ...defaultParams,
      lookBackDate: "2026-08-01T00:00:00.000Z",
      filter: "severity:>=70",
    });

    expect(filter).toBe(
      "updated_timestamp:>='2026-08-01T00:00:00.000Z'+updated_timestamp:<='2026-08-31T11:58:00.000Z'+(severity:>=70)",
    );
  });

  test("leaves hidden alerts out by default, as List Alerts does, and includes them on request", async () => {
    const sent: string[] = [];

    mockPoll([], (query) => {
      sent.push(query.include_hidden);
    });
    await invokePollingTrigger(
      newOrUpdatedAlerts,
      createPollingHarness().context,
      defaultParams,
    );

    mockPoll([], (query) => {
      sent.push(query.include_hidden);
    });
    await invokePollingTrigger(
      newOrUpdatedAlerts,
      createPollingHarness().context,
      { ...defaultParams, includeHidden: true },
    );

    expect(sent).toEqual(["false", "true"]);
  });

  test("ignores the Look-back Date once a watermark is stored", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-08-31T12:00:00.000Z"));
    const harness = createPollingHarness({
      watermark: "2026-08-31T08:00:00Z",
      boundaryIds: [],
    });
    let filter = "";

    mockPoll([], (query) => {
      filter = query.filter;
    });

    await invokePollingTrigger(newOrUpdatedAlerts, harness.context, {
      ...defaultParams,
      lookBackDate: "2026-08-01T00:00:00.000Z",
    });

    expect(filter).toMatch(/^updated_timestamp:>='2026-08-31T08:00:00Z'/);
  });

  test("delivers every seeded record while the backfill drains, whatever the visibility toggles", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-08-31T12:00:00.000Z"));
    const harness = createPollingHarness();
    const toggledOff = {
      ...defaultParams,
      lookBackDate: "2026-08-01T00:00:00.000Z",
      showNewRecords: false,
      showUpdatedRecords: false,
      recordsPerPoll: 2,
    };

    mockPoll([
      alert("alert-a", "2026-08-10T00:00:00Z", "2026-07-01T00:00:00Z"),
      alert("alert-b", "2026-08-11T00:00:00Z"),
    ]);
    const first = await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      toggledOff,
    );

    expect(emittedIds(first.result)).toEqual(["alert-b", "alert-a"]);
    expect(harness.store.state).toEqual({
      watermark: "2026-08-11T00:00:00Z",
      boundaryIds: ["alert-b"],
      backfillActive: true,
    });

    mockPoll([alert("alert-c", "2026-08-12T00:00:00Z")]);
    const second = await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      toggledOff,
    );

    expect(emittedIds(second.result)).toEqual(["alert-c"]);
    expect(harness.store.state.backfillActive).toBe(false);

    mockPoll([alert("alert-d", "2026-08-13T00:00:00Z")]);
    const third = await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      toggledOff,
    );

    expect(changesOf(third.result)).toEqual({});
  });
});

describe("newOrUpdatedAlerts cursor handling", () => {
  test("advances the watermark to the newest record it drained", async () => {
    const harness = createPollingHarness({
      watermark: "2026-08-31T08:00:00Z",
      boundaryIds: [],
    });

    mockPoll([
      alert("alert-a", "2026-08-31T08:02:19Z"),
      alert("alert-b", "2026-08-31T08:04:00Z"),
    ]);

    const { result } = await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      defaultParams,
    );

    expect(result.polledNoChanges).toBe(false);
    expect(harness.store.state).toEqual({
      watermark: "2026-08-31T08:04:00Z",
      boundaryIds: ["alert-b"],
      backfillActive: false,
    });
  });

  test("filters records already emitted at the boundary before anything else", async () => {
    const harness = createPollingHarness({
      watermark: "2026-08-31T08:02:19Z",
      boundaryIds: ["alert-a"],
    });

    mockPoll([
      alert("alert-a", "2026-08-31T08:02:19Z"),
      alert("alert-b", "2026-08-31T08:05:00Z"),
    ]);

    const { result } = await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      defaultParams,
    );

    const emitted = [
      ...(changesOf(result).createdRecords ?? []),
      ...(changesOf(result).updatedRecords ?? []),
    ].map((record) => record.composite_id);
    expect(emitted).toEqual(["alert-b"]);
  });

  test("accumulates boundary identifiers when the watermark does not move", async () => {
    const harness = createPollingHarness({
      watermark: "2026-08-31T08:02:19Z",
      boundaryIds: ["alert-a"],
    });

    mockPoll([alert("alert-b", "2026-08-31T08:02:19Z")]);
    await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      defaultParams,
    );

    expect(harness.store.state).toEqual({
      watermark: "2026-08-31T08:02:19Z",
      boundaryIds: ["alert-a", "alert-b"],
      backfillActive: false,
    });

    mockPoll([alert("alert-c", "2026-08-31T08:02:19Z")]);
    await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      defaultParams,
    );

    expect(harness.store.state).toEqual({
      watermark: "2026-08-31T08:02:19Z",
      boundaryIds: ["alert-a", "alert-b", "alert-c"],
      backfillActive: false,
    });
  });

  test("does not persist state when the poll found nothing", async () => {
    const harness = createPollingHarness({
      watermark: "2026-08-31T08:02:19Z",
      boundaryIds: ["alert-a"],
    });

    mockPoll([]);

    const { result } = await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      defaultParams,
    );

    expect(result.polledNoChanges).toBe(true);
    expect(harness.setStateCalls).toEqual([]);
    expect(harness.store.state).toEqual({
      watermark: "2026-08-31T08:02:19Z",
      boundaryIds: ["alert-a"],
    });
  });
});

describe("newOrUpdatedAlerts created and updated split", () => {
  test("splits the drained page against the watermark it started from", async () => {
    const harness = createPollingHarness({
      watermark: "2026-08-31T08:02:19.500Z",
      boundaryIds: [],
    });

    mockPoll([
      alert("alert-new", "2026-08-31T08:10:00Z", "2026-08-31T08:02:19Z"),
      alert("alert-old", "2026-08-31T08:11:00Z", "2026-08-30T22:14:07Z"),
    ]);

    const { result } = await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      defaultParams,
    );

    expect(
      changesOf(result).createdRecords?.map((r) => r.composite_id),
    ).toEqual(["alert-new"]);
    expect(
      changesOf(result).updatedRecords?.map((r) => r.composite_id),
    ).toEqual(["alert-old"]);
  });

  test("suppresses the createdRecords key when new records are switched off", async () => {
    const harness = createPollingHarness({
      watermark: "2026-08-31T08:00:00Z",
      boundaryIds: [],
    });

    mockPoll([alert("alert-a", "2026-08-31T08:02:19Z")]);

    const { result } = await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      { ...defaultParams, showNewRecords: false },
    );

    expect(changesOf(result)).not.toHaveProperty("createdRecords");
    expect(changesOf(result).updatedRecords).toEqual([]);
  });

  test("suppresses the updatedRecords key when updated records are switched off", async () => {
    const harness = createPollingHarness({
      watermark: "2026-08-31T08:00:00Z",
      boundaryIds: [],
    });

    mockPoll([alert("alert-a", "2026-08-31T08:02:19Z")]);

    const { result } = await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      { ...defaultParams, showUpdatedRecords: false },
    );

    expect(changesOf(result)).not.toHaveProperty("updatedRecords");
    expect(changesOf(result).createdRecords?.length).toBe(1);
  });

  test("still advances the cursor when both visibility toggles are off", async () => {
    const harness = createPollingHarness({
      watermark: "2026-08-31T08:00:00Z",
      boundaryIds: [],
    });

    mockPoll([alert("alert-a", "2026-08-31T08:02:19Z")]);

    const { result } = await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      {
        ...defaultParams,
        showNewRecords: false,
        showUpdatedRecords: false,
      },
    );

    expect(result.polledNoChanges).toBe(true);
    expect(harness.store.state.watermark).toBe("2026-08-31T08:02:19Z");
  });
});

describe("newOrUpdatedAlerts batching", () => {
  test("declares in-place Tier 1 batching support", () => {
    expect(newOrUpdatedAlerts.triggerResolverSupport).toBe("valid");
    expect(newOrUpdatedAlerts.batchConfig?.batchSize).toBe(50);
    expect(typeof newOrUpdatedAlerts.triggerResolver?.resolveItems).toBe(
      "function",
    );
  });

  test("resolveItems flattens the documented example payload into tagged items", () => {
    const items = newOrUpdatedAlerts.triggerResolver?.resolveItems?.(
      {} as ActionContext,
      newOrUpdatedAlertsExamplePayload as never,
    ) as FalconRecordChange[];

    expect(items).toHaveLength(2);
    expect(items[0].changeType).toBe("created");
    expect(items[1].changeType).toBe("updated");
    const exampleChanges = newOrUpdatedAlertsExamplePayload.payload.body
      .data as FalconChangesObject;
    expect(items.map((item) => item.record.composite_id)).toEqual([
      exampleChanges.createdRecords?.[0].composite_id,
      exampleChanges.updatedRecords?.[0].composite_id,
    ]);
  });

  test("resolveItems yields nothing for an absent or empty changes object", () => {
    const resolve = newOrUpdatedAlerts.triggerResolver?.resolveItems;

    expect(
      resolve?.(
        {} as ActionContext,
        {
          payload: { body: { data: undefined } },
        } as never,
      ),
    ).toEqual([]);
    expect(
      resolve?.(
        {} as ActionContext,
        {
          payload: { body: { data: {} } },
        } as never,
      ),
    ).toEqual([]);
  });

  test("clamps the page size to the batched page cap when batching is enabled", async () => {
    const harness = createPollingHarness({
      watermark: "2026-08-31T08:00:00Z",
      boundaryIds: [],
    });
    let limit = "";

    mockPoll([alert("alert-a", "2026-08-31T08:02:19Z")], (query) => {
      limit = query.limit;
    });

    await invokePollingTrigger(
      newOrUpdatedAlerts,
      { ...harness.context, batch: { enabled: true, batchSize: 50 } },
      { ...defaultParams, recordsPerPoll: 500 },
    );

    expect(limit).toBe(String(MAX_BATCHED_PAGE_SIZE));
  });

  test("leaves the requested page size alone when batching is off", async () => {
    const harness = createPollingHarness({
      watermark: "2026-08-31T08:00:00Z",
      boundaryIds: [],
    });
    let limit = "";

    mockPoll([alert("alert-a", "2026-08-31T08:02:19Z")], (query) => {
      limit = query.limit;
    });

    await invokePollingTrigger(newOrUpdatedAlerts, harness.context, {
      ...defaultParams,
      recordsPerPoll: 500,
    });

    expect(limit).toBe("500");
  });
});

describe("newOrUpdatedAlerts cursor safety", () => {
  test("holds back a record updated between the query and the hydration until a later poll", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-08-31T12:00:00.000Z"));
    const harness = createPollingHarness({
      watermark: "2026-08-31T08:00:00Z",
      boundaryIds: [],
    });
    let filter = "";

    mockQuery(["alert-a", "alert-b"], (query) => {
      filter = query.filter;
    });
    mockEntities([
      alert("alert-a", "2026-08-31T08:01:00Z"),
      alert("alert-b", "2026-08-31T11:59:30Z"),
    ]);

    const first = await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      { ...defaultParams, recordsPerPoll: 2 },
    );

    expect(filter).toContain("updated_timestamp:<='2026-08-31T11:58:00.000Z'");
    expect(emittedIds(first.result)).toEqual(["alert-a"]);
    expect(harness.store.state.watermark).toBe("2026-08-31T08:01:00Z");

    vi.setSystemTime(new Date("2026-08-31T12:05:00.000Z"));
    mockQuery(["alert-c", "alert-b"]);
    mockEntities([
      alert("alert-c", "2026-08-31T08:03:00Z"),
      alert("alert-b", "2026-08-31T11:59:30Z"),
    ]);

    const second = await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      { ...defaultParams, recordsPerPoll: 2 },
    );

    expect(emittedIds(second.result)).toEqual(["alert-c", "alert-b"]);
    expect(harness.store.state.watermark).toBe("2026-08-31T11:59:30Z");
  });

  test("reads a full query page as full even when hydration returns fewer records", async () => {
    const harness = createPollingHarness({
      watermark: "2026-08-31T08:02:19Z",
      boundaryIds: ["alert-a", "alert-b"],
    });
    const filters: string[] = [];

    mockQuery(["alert-a", "alert-b"], (query) => filters.push(query.filter));
    mockEntities([alert("alert-a", "2026-08-31T08:02:19Z")]);
    mockQuery(["alert-a", "alert-b"], (query) => filters.push(query.filter));
    mockQuery(["alert-c"], (query) => filters.push(query.filter));
    mockEntities([alert("alert-c", "2026-08-31T08:06:00Z")]);

    const { result } = await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      { ...defaultParams, recordsPerPoll: 2 },
    );

    expect(emittedIds(result)).toEqual(["alert-c"]);
    expect(filters[1]).toBe("updated_timestamp:'2026-08-31T08:02:19Z'");
    expect(filters[2]).toMatch(/^updated_timestamp:>'2026-08-31T08:02:19Z'/);
  });

  test("drains a tie group larger than a page in one request at the API maximum", async () => {
    const harness = createPollingHarness({
      watermark: "2026-08-31T08:02:19Z",
      boundaryIds: ["alert-a", "alert-b"],
    });
    const queries: Record<string, string>[] = [];

    mockQuery(["alert-a", "alert-b"], (query) => queries.push(query));
    mockEntities([
      alert("alert-a", "2026-08-31T08:02:19Z"),
      alert("alert-b", "2026-08-31T08:02:19Z"),
    ]);
    mockQuery(["alert-a", "alert-b", "alert-c", "alert-d"], (query) =>
      queries.push(query),
    );
    mockEntities([
      alert("alert-c", "2026-08-31T08:02:19Z"),
      alert("alert-d", "2026-08-31T08:02:19Z"),
    ]);

    const { result } = await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      { ...defaultParams, recordsPerPoll: 2 },
    );

    expect(queries[1].limit).toBe("10000");
    expect(queries[1]).not.toHaveProperty("offset");
    expect(emittedIds(result)).toEqual(["alert-c", "alert-d"]);
    expect(harness.store.state.watermark).toBe("2026-08-31T08:02:19Z");
    expect(harness.store.state.boundaryIds).toEqual([
      "alert-a",
      "alert-b",
      "alert-c",
      "alert-d",
    ]);
  });

  test("throws when the tie group fills the API maximum", async () => {
    const harness = createPollingHarness({
      watermark: "2026-08-31T08:02:19Z",
      boundaryIds: ["alert-a", "alert-b"],
    });
    const tieGroup = Array.from({ length: 10000 }, (_, i) => `tie-${i}`);

    mockQuery(["alert-a", "alert-b"]);
    mockEntities([
      alert("alert-a", "2026-08-31T08:02:19Z"),
      alert("alert-b", "2026-08-31T08:02:19Z"),
    ]);
    mockQuery(tieGroup);

    await expect(
      invokePollingTrigger(newOrUpdatedAlerts, harness.context, {
        ...defaultParams,
        recordsPerPoll: 2,
      }),
    ).rejects.toThrow(/Cannot advance the polling cursor/);
  });

  test("never moves the watermark backward and skips records below it", async () => {
    const harness = createPollingHarness({
      watermark: "2026-08-31T08:00:00Z",
      boundaryIds: [],
    });

    mockQuery(["alert-old"]);
    mockEntities([alert("alert-old", "2026-08-31T07:59:59Z")]);

    const { result } = await invokePollingTrigger(
      newOrUpdatedAlerts,
      harness.context,
      defaultParams,
    );

    expect(emittedIds(result)).toEqual([]);
    expect(harness.store.state.watermark).toBe("2026-08-31T08:00:00Z");
  });
});
