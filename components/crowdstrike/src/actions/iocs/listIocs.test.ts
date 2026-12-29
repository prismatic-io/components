import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { listIocsExamplePayload } from "../../examplePayloads/iocs";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { listIocs } from "./listIocs";

const COMBINED_PATH = "/iocs/combined/indicator/v1";

const params = {
  connection: testConnection,
  filter: "type:'sha256'",
  fetchAll: false,
  pagination: { limit: 100, after: undefined },
  sort: undefined,
};

afterEach(() => {
  nock.cleanAll();
});

describe("listIocs", () => {
  test("returns one page of custom indicator records", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, listIocsExamplePayload.data);

    const { result } = await invoke(listIocs, params);

    expect(result.data).toEqual(listIocsExamplePayload.data);
    expect(query).toEqual({ filter: "type:'sha256'", limit: "100" });
  });

  test("passes an opaque cursor through when one is supplied", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, listIocsExamplePayload.data);

    await invoke(listIocs, {
      ...params,
      pagination: {
        limit: 100,
        after: "eyJvZmZzZXQiOjEwMH0",
      },
    });

    expect(query.after).toBe("eyJvZmZzZXQiOjEwMH0");
  });

  test("follows the after token, never an offset, when fetching every page", async () => {
    const [indicator] = listIocsExamplePayload.data.resources ?? [];
    const queries: Record<string, string>[] = [];
    const recordQuery = (actual: object) => {
      queries.push(actual as Record<string, string>);
      return true;
    };

    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query(recordQuery)
      .reply(200, {
        resources: [indicator],
        meta: { pagination: { limit: 1, total: 2, after: "token-2" } },
      });
    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query(recordQuery)
      .reply(200, {
        resources: [indicator],
        meta: { pagination: { limit: 1, total: 2 } },
      });

    const { result } = await invoke(listIocs, { ...params, fetchAll: true });

    expect((result.data as { resources: unknown[] }).resources).toHaveLength(2);
    expect(queries[1].after).toBe("token-2");
    for (const query of queries) {
      expect(query).not.toHaveProperty("offset");
    }
  });

  test("sends no optional parameters when every optional input is omitted", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, listIocsExamplePayload.data);

    await invoke(listIocs, {
      ...params,
      filter: undefined,
      sort: undefined,
      pagination: { limit: undefined, after: undefined },
    });

    expect(query).toEqual({});
  });

  test("surfaces a rejected search", async () => {
    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query(true)
      .reply(400, falconError(400, "invalid filter expression"));

    await expect(
      invoke(listIocs, { ...params, filter: "nonsense::" }),
    ).rejects.toThrow(/status code 400/);
  });
});
