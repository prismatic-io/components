import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { listAlertsExamplePayload } from "../../examplePayloads/alerts";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { listAlerts } from "./listAlerts";
import { getAlertsExamplePayload } from "../../examplePayloads/alerts";

const alertExample = getAlertsExamplePayload.data.resources[0] as Record<
  string,
  string
>;

const QUERY_PATH = "/alerts/queries/alerts/v2";
const ENTITIES_PATH = "/alerts/entities/alerts/v2";

const params = {
  connection: testConnection,
  filter: "status:'new'",
  query: undefined,
  fetchAll: false,
  pagination: { limit: 100, offset: 0 },
  sort: undefined,
  includeHidden: false,
};

afterEach(() => {
  nock.cleanAll();
});

describe("listAlerts", () => {
  test("queries for composite IDs then hydrates them, returning both", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, {
        resources: [alertExample.composite_id],
        meta: listAlertsExamplePayload.data.meta,
      });
    nock(FALCON_BASE)
      .post(ENTITIES_PATH, { composite_ids: [alertExample.composite_id] })
      .reply(200, { resources: [alertExample] });

    const { result } = await invoke(listAlerts, params);

    expect(result.data).toEqual(listAlertsExamplePayload.data);
    expect(query).toEqual({
      filter: "status:'new'",
      limit: "100",
      offset: "0",
      include_hidden: "false",
    });
  });

  test("stops fetching all at the 10,000-record window the alerts query allows", async () => {
    const requested: [string, string][] = [];

    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query(true)
      .times(4)
      .reply(200, (uri) => {
        const search = new URL(uri, FALCON_BASE).searchParams;
        const offset = search.get("offset") ?? "0";
        const limit = search.get("limit") ?? "100";
        requested.push([offset, limit]);
        return {
          resources: Array.from(
            { length: Number(limit) },
            (_, index) => `id-${Number(offset) + index}`,
          ),
          meta: {
            pagination: {
              offset: Number(offset),
              limit: Number(limit),
              total: 25000,
            },
          },
        };
      });
    nock(FALCON_BASE)
      .post(ENTITIES_PATH)
      .times(1000)
      .reply(200, { resources: [] });

    const { result } = await invoke(listAlerts, {
      ...params,
      fetchAll: true,
      pagination: { limit: 4000, offset: 0 },
    });

    expect(requested).toEqual([
      ["0", "4000"],
      ["4000", "4000"],
      ["8000", "2000"],
    ]);
    expect(result.data.ids).toHaveLength(10000);
    expect(result.data.meta?.pagination?.total).toBe(25000);
  });

  test("sends no optional parameters when every optional input is omitted", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, { resources: [] });

    await invoke(listAlerts, {
      ...params,
      filter: undefined,
      query: undefined,
      sort: undefined,
      pagination: { limit: undefined, offset: undefined },
    });

    expect(query).toEqual({ include_hidden: "false" });
  });

  test("surfaces a rejected query", async () => {
    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query(true)
      .reply(400, falconError(400, "invalid filter expression"));

    await expect(
      invoke(listAlerts, { ...params, filter: "nonsense::" }),
    ).rejects.toThrow(/status code 400/);
  });
});
