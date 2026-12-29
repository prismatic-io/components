import type { HttpClient } from "@prismatic-io/spectral/dist/clients/http";
import nock from "nock";
import { createClient } from "../client";
import { getAlertsExamplePayload } from "../examplePayloads";
import { FALCON_BASE, testConnection } from "../testHelpers";
import { drainFreshRecords } from "./drain";

const alertExample = getAlertsExamplePayload.data.resources[0] as Record<
  string,
  string
>;

const QUERY_PATH = "/alerts/queries/alerts/v2";
const ENTITIES_PATH = "/alerts/entities/alerts/v2";

const BOUNDARY_WATERMARK = "2026-08-31T08:02:19Z";

const drainOptions = (overrides: {
  limit: number;
  boundaryIds?: Set<string>;
  queryParams?: Record<string, unknown>;
}) => ({
  watermark: BOUNDARY_WATERMARK,
  queryPath: QUERY_PATH,
  entitiesPath: ENTITIES_PATH,
  bodyKey: "composite_ids" as const,
  timestampField: "updated_timestamp",
  idField: "composite_id",
  horizon: "2026-08-31T12:00:00Z",
  limit: overrides.limit,
  boundaryIds: overrides.boundaryIds ?? new Set<string>(),
  queryParams: overrides.queryParams,
});

const alert = (compositeId: string, updatedTimestamp: string) => ({
  ...alertExample,
  composite_id: compositeId,
  updated_timestamp: updatedTimestamp,
});

let client: HttpClient;

beforeAll(async () => {
  client = await createClient(testConnection);
});

afterEach(() => {
  nock.cleanAll();
});

describe("drainFreshRecords", () => {
  test("hydrates one page, sorted ascending with no offset on the first request", async () => {
    const record = alert("alert-1", "2026-08-31T08:02:19Z");
    let observedQuery: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query((actual) => {
        observedQuery = actual as Record<string, string>;
        return true;
      })
      .reply(200, { resources: ["alert-1"] });
    nock(FALCON_BASE)
      .post(ENTITIES_PATH, { composite_ids: ["alert-1"] })
      .reply(200, { resources: [record] });

    const { records: fresh } = await drainFreshRecords(
      client,
      drainOptions({ limit: 100 }),
    );

    expect(fresh).toEqual([record]);
    expect(observedQuery.sort).toBe("updated_timestamp|asc");
    expect(observedQuery.limit).toBe("100");
    expect(observedQuery).not.toHaveProperty("offset");
  });

  test("removes records whose identifier is already in the boundary set", async () => {
    const seen = alert("alert-seen", "2026-08-31T08:02:19Z");
    const unseen = alert("alert-new", "2026-08-31T08:02:20Z");

    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query(true)
      .reply(200, { resources: ["alert-seen", "alert-new"] });
    nock(FALCON_BASE)
      .post(ENTITIES_PATH)
      .reply(200, { resources: [seen, unseen] });

    const { records: fresh } = await drainFreshRecords(
      client,
      drainOptions({ limit: 100, boundaryIds: new Set(["alert-seen"]) }),
    );

    expect(fresh).toEqual([unseen]);
  });

  test("emits a boundary record again once it has been updated past the watermark", async () => {
    const updatedSince = alert("alert-seen", "2026-08-31T08:03:00Z");

    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query(true)
      .reply(200, { resources: ["alert-seen"] });
    nock(FALCON_BASE)
      .post(ENTITIES_PATH)
      .reply(200, { resources: [updatedSince] });

    const { records: fresh } = await drainFreshRecords(
      client,
      drainOptions({ limit: 100, boundaryIds: new Set(["alert-seen"]) }),
    );

    expect(fresh).toEqual([updatedSince]);
  });

  test("reads the whole tie group when a full page is consumed entirely by the boundary set", async () => {
    const seenA = alert("alert-a", "2026-08-31T08:02:19Z");
    const seenB = alert("alert-b", "2026-08-31T08:02:19Z");
    const freshC = alert("alert-c", "2026-08-31T08:02:19Z");
    const queries: Record<string, string>[] = [];

    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query((actual) => {
        queries.push(actual as Record<string, string>);
        return true;
      })
      .reply(200, { resources: ["alert-a", "alert-b"] });
    nock(FALCON_BASE)
      .post(ENTITIES_PATH)
      .reply(200, { resources: [seenA, seenB] });
    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query((actual) => {
        queries.push(actual as Record<string, string>);
        return true;
      })
      .reply(200, { resources: ["alert-a", "alert-b", "alert-c"] });
    nock(FALCON_BASE)
      .post(ENTITIES_PATH, { composite_ids: ["alert-c"] })
      .reply(200, { resources: [freshC] });

    const drained = await drainFreshRecords(
      client,
      drainOptions({
        limit: 2,
        boundaryIds: new Set(["alert-a", "alert-b"]),
      }),
    );

    expect(drained).toEqual({ records: [freshC], hasMore: true });
    expect(queries[1].filter).toBe(`updated_timestamp:'${BOUNDARY_WATERMARK}'`);
    expect(queries[1].limit).toBe("10000");
    expect(queries[1].sort).toBe("updated_timestamp|asc");
    expect(queries[1]).not.toHaveProperty("offset");
  });

  test("sends the resource query parameters on the page query and the tie-group query", async () => {
    const seenA = alert("alert-a", "2026-08-31T08:02:19Z");
    const freshB = alert("alert-b", "2026-08-31T08:02:19Z");
    const queries: Record<string, string>[] = [];
    const capture = (actual: object) => {
      queries.push(actual as Record<string, string>);
      return true;
    };

    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query(capture)
      .reply(200, { resources: ["alert-a"] });
    nock(FALCON_BASE)
      .post(ENTITIES_PATH)
      .reply(200, { resources: [seenA] });
    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query(capture)
      .reply(200, { resources: ["alert-a", "alert-b"] });
    nock(FALCON_BASE)
      .post(ENTITIES_PATH, { composite_ids: ["alert-b"] })
      .reply(200, { resources: [freshB] });

    await drainFreshRecords(
      client,
      drainOptions({
        limit: 1,
        boundaryIds: new Set(["alert-a"]),
        queryParams: { include_hidden: false },
      }),
    );

    expect(queries).toHaveLength(2);
    expect(queries[0].include_hidden).toBe("false");
    expect(queries[1].include_hidden).toBe("false");
  });

  test("moves strictly past the watermark once its tie group is fully emitted", async () => {
    const seenA = alert("alert-a", "2026-08-31T08:02:19Z");
    const seenB = alert("alert-b", "2026-08-31T08:02:19Z");
    const freshD = alert("alert-d", "2026-08-31T08:02:20Z");
    const filters: string[] = [];
    const capture = (actual: object) => {
      filters.push((actual as Record<string, string>).filter);
      return true;
    };

    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query(capture)
      .reply(200, { resources: ["alert-a", "alert-b"] });
    nock(FALCON_BASE)
      .post(ENTITIES_PATH)
      .reply(200, { resources: [seenA, seenB] });
    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query(capture)
      .reply(200, { resources: ["alert-a", "alert-b"] });
    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query(capture)
      .reply(200, { resources: ["alert-d"] });
    nock(FALCON_BASE)
      .post(ENTITIES_PATH)
      .reply(200, { resources: [freshD] });

    const drained = await drainFreshRecords(
      client,
      drainOptions({
        limit: 2,
        boundaryIds: new Set(["alert-a", "alert-b"]),
      }),
    );

    expect(drained).toEqual({ records: [freshD], hasMore: false });
    expect(filters[2]).toBe(
      `updated_timestamp:>'${BOUNDARY_WATERMARK}'+updated_timestamp:<='2026-08-31T12:00:00Z'`,
    );
  });

  test("counts a full page in queried identifiers, not hydrated records", async () => {
    const seenA = alert("alert-a", "2026-08-31T08:02:19Z");
    const tieQuery = nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query((actual) => (actual as Record<string, string>).limit === "10000")
      .reply(200, { resources: ["alert-a", "alert-b"] });

    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query((actual) => (actual as Record<string, string>).limit === "2")
      .times(2)
      .reply(200, { resources: ["alert-a", "alert-b"] });
    nock(FALCON_BASE)
      .post(ENTITIES_PATH)
      .times(2)
      .reply(200, { resources: [seenA] });

    const drained = await drainFreshRecords(
      client,
      drainOptions({
        limit: 2,
        boundaryIds: new Set(["alert-a", "alert-b"]),
      }),
    );

    expect(tieQuery.isDone()).toBe(true);
    expect(drained.hasMore).toBe(true);
  });

  test("holds back a record stamped past the horizon and one below the watermark", async () => {
    const below = alert("alert-below", "2026-08-31T08:02:18Z");
    const inRange = alert("alert-in", "2026-08-31T09:00:00Z");
    const pastHorizon = alert("alert-late", "2026-08-31T12:00:01Z");

    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query(true)
      .reply(200, { resources: ["alert-below", "alert-in", "alert-late"] });
    nock(FALCON_BASE)
      .post(ENTITIES_PATH)
      .reply(200, { resources: [below, inRange, pastHorizon] });

    const { records } = await drainFreshRecords(
      client,
      drainOptions({ limit: 100 }),
    );

    expect(records).toEqual([inRange]);
  });

  test("stops after the query with no hydration call when nothing matched", async () => {
    const queryScope = nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query(true)
      .reply(200, { resources: [] });
    const entitiesScope = nock(FALCON_BASE)
      .post(ENTITIES_PATH)
      .reply(200, { resources: [] });

    const { records: fresh } = await drainFreshRecords(
      client,
      drainOptions({ limit: 100 }),
    );

    expect(fresh).toEqual([]);
    expect(queryScope.isDone()).toBe(true);
    expect(entitiesScope.isDone()).toBe(false);
  });

  test("throws a trigger-definition error when the identifier field is absent", async () => {
    const { composite_id: _dropped, ...withoutId } = alert(
      "alert-1",
      "2026-08-31T08:02:19Z",
    );

    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query(true)
      .reply(200, { resources: ["alert-1"] });
    nock(FALCON_BASE)
      .post(ENTITIES_PATH)
      .reply(200, { resources: [withoutId] });

    await expect(
      drainFreshRecords(client, drainOptions({ limit: 100 })),
    ).rejects.toThrow(/have no "composite_id" property/);
  });

  test("throws a trigger-definition error when the timestamp field is absent", async () => {
    const { updated_timestamp: _dropped, ...withoutTimestamp } = alert(
      "alert-1",
      "2026-08-31T08:02:19Z",
    );

    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query(true)
      .reply(200, { resources: ["alert-1"] });
    nock(FALCON_BASE)
      .post(ENTITIES_PATH)
      .reply(200, { resources: [withoutTimestamp] });

    await expect(
      drainFreshRecords(client, drainOptions({ limit: 100 })),
    ).rejects.toThrow(/have no "updated_timestamp" property/);
  });

  test("throws rather than stalling when the tie group fills the API maximum", async () => {
    const ids = Array.from({ length: 100 }, (_, i) => `dup-${i}`);
    const tieGroup = Array.from({ length: 10000 }, (_, i) => `tie-${i}`);
    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query(true)
      .reply(200, { resources: ids })
      .post(ENTITIES_PATH)
      .reply(200, {
        resources: ids.map((id) => alert(id, BOUNDARY_WATERMARK)),
      })
      .get(QUERY_PATH)
      .query(true)
      .reply(200, { resources: tieGroup });

    await expect(
      drainFreshRecords(
        client,
        drainOptions({ limit: 100, boundaryIds: new Set(ids) }),
      ),
    ).rejects.toThrow(/Cannot advance the polling cursor/);
  });
});
