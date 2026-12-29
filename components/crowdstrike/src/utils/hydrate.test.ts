import type { HttpClient } from "@prismatic-io/spectral/dist/clients/http";
import nock from "nock";
import { createClient } from "../client";
import { FALCON_BASE, testConnection } from "../testHelpers";
import { hydrateByIds, queryThenHydrate } from "./hydrate";
import {
  getAlertsExamplePayload,
  getHostDetailsExamplePayload,
} from "../examplePayloads";

const alertExample = getAlertsExamplePayload.data.resources[0] as Record<
  string,
  string
>;
const deviceExample = getHostDetailsExamplePayload.data
  .resources?.[0] as Record<string, string>;

const ENTITIES_PATH = "/alerts/entities/alerts/v2";
const DEVICES_QUERY = "/devices/queries/devices/v1";
const DEVICES_ENTITIES = "/devices/entities/devices/v2";

let client: HttpClient;

beforeAll(async () => {
  client = await createClient(testConnection);
});

afterEach(() => {
  nock.cleanAll();
});

describe("hydrateByIds", () => {
  test("splits identifiers into 100-per-call batches", async () => {
    const identifiers = Array.from(
      { length: 250 },
      (_, index) => `id-${index}`,
    );
    const batchSizes: number[] = [];

    nock(FALCON_BASE)
      .post(ENTITIES_PATH, (body) => {
        batchSizes.push((body.composite_ids as string[]).length);
        return true;
      })
      .times(3)
      .reply(200, { resources: [alertExample] });

    const resources = await hydrateByIds(
      client,
      ENTITIES_PATH,
      identifiers,
      "composite_ids",
    );

    expect(batchSizes).toEqual([100, 100, 50]);
    expect(resources).toHaveLength(3);
    expect(nock.isDone()).toBe(true);
  });

  test("short-circuits with no HTTP call at all when given no identifiers", async () => {
    const scope = nock(FALCON_BASE)
      .post(ENTITIES_PATH)
      .reply(200, { resources: [alertExample] });

    const resources = await hydrateByIds(
      client,
      ENTITIES_PATH,
      [],
      "composite_ids",
    );

    expect(resources).toEqual([]);
    expect(scope.isDone()).toBe(false);
  });

  test("keys the body by `ids` by default and by `composite_ids` on request", async () => {
    const bodies: Record<string, unknown>[] = [];

    nock(FALCON_BASE)
      .post(DEVICES_ENTITIES, (body) => {
        bodies.push(body);
        return true;
      })
      .times(2)
      .reply(200, { resources: [deviceExample] });

    await hydrateByIds(client, DEVICES_ENTITIES, ["a"]);
    await hydrateByIds(client, DEVICES_ENTITIES, ["a"], "composite_ids");

    expect(bodies).toEqual([{ ids: ["a"] }, { composite_ids: ["a"] }]);
  });

  test("rejects a batch that answers 400, even with some records resolved", async () => {
    nock(FALCON_BASE)
      .post(DEVICES_ENTITIES)
      .reply(400, {
        resources: [deviceExample],
        errors: [{ code: 400, message: "invalid device id [missing]" }],
      });

    await expect(
      hydrateByIds(client, DEVICES_ENTITIES, ["good", "missing"]),
    ).rejects.toThrow("Request failed with status code 400");
  });

  test("treats a reply carrying no resources key as an empty batch", async () => {
    nock(FALCON_BASE).post(ENTITIES_PATH).reply(200, {});

    await expect(
      hydrateByIds(client, ENTITIES_PATH, ["a"], "composite_ids"),
    ).resolves.toEqual([]);
  });
});

describe("queryThenHydrate", () => {
  test("resolves queried identifiers into records and returns both", async () => {
    nock(FALCON_BASE)
      .get(DEVICES_QUERY)
      .query(true)
      .reply(200, {
        resources: [deviceExample.device_id],
        meta: { pagination: { offset: 0, limit: 100, total: 1 } },
      });
    nock(FALCON_BASE)
      .post(DEVICES_ENTITIES, { ids: [deviceExample.device_id] })
      .reply(200, { resources: [deviceExample] });

    const result = await queryThenHydrate(
      client,
      DEVICES_QUERY,
      DEVICES_ENTITIES,
      { limit: 100 },
      false,
    );

    expect(result.ids).toEqual([deviceExample.device_id]);
    expect(result.resources).toEqual([deviceExample]);
    expect(result.meta?.pagination?.total).toBe(1);
  });

  test("makes no hydration call when the query matched nothing", async () => {
    nock(FALCON_BASE)
      .get(DEVICES_QUERY)
      .query(true)
      .reply(200, { resources: [], meta: { pagination: { total: 0 } } });
    const entitiesScope = nock(FALCON_BASE)
      .post(DEVICES_ENTITIES)
      .reply(200, { resources: [deviceExample] });

    const result = await queryThenHydrate(
      client,
      DEVICES_QUERY,
      DEVICES_ENTITIES,
      {},
      false,
    );

    expect(result).toEqual({
      resources: [],
      ids: [],
      meta: { pagination: { total: 0 } },
    });
    expect(entitiesScope.isDone()).toBe(false);
  });
});
