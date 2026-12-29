import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { listHostsExamplePayload } from "../../examplePayloads/hosts";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { listHosts } from "./listHosts";

const COMBINED_PATH = "/devices/combined/devices/v1";

const params = {
  connection: testConnection,
  filter: "platform_name:'Windows'",
  fetchAll: false,
  pagination: { limit: 100, offset: "page-token" },
  sort: "last_seen.desc",
  fields: [] as string[],
};

afterEach(() => {
  nock.cleanAll();
});

describe("listHosts", () => {
  test("returns one page of device records from the combined endpoint", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, listHostsExamplePayload.data);

    const { result } = await invoke(listHosts, params);

    expect(result.data).toEqual(listHostsExamplePayload.data);
    expect(query).toEqual({
      filter: "platform_name:'Windows'",
      limit: "100",
      offset: "page-token",
      sort: "last_seen.desc",
    });
  });

  test("follows each page's next token when fetching every page", async () => {
    const offsets: (string | undefined)[] = [];
    const recordOffset = (actual: object) => {
      offsets.push((actual as Record<string, string>).offset);
      return true;
    };
    const device = listHostsExamplePayload.data.resources?.[0] as object;

    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query(recordOffset)
      .reply(200, {
        resources: [device],
        meta: { pagination: { offset: "", limit: 1, total: 2, next: "n-1" } },
      });
    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query(recordOffset)
      .reply(200, {
        resources: [device],
        meta: { pagination: { offset: "n-1", limit: 1, total: 2, next: "" } },
      });

    const { result } = await invoke(listHosts, {
      ...params,
      fetchAll: true,
      pagination: { limit: 1, offset: undefined },
    });

    expect(offsets).toEqual([undefined, "n-1"]);
    expect((result.data as { resources: unknown[] }).resources).toHaveLength(2);
  });

  test("sends a Fields selection as repeated parameters", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, listHostsExamplePayload.data);

    await invoke(listHosts, { ...params, fields: ["hostname", "status"] });

    expect(query.fields).toEqual(["hostname", "status"]);
  });

  test("sends no optional parameters when every optional input is omitted", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, listHostsExamplePayload.data);

    await invoke(listHosts, {
      ...params,
      filter: undefined,
      sort: undefined,
      pagination: { limit: undefined, offset: undefined },
      fields: [],
    });

    expect(query).toEqual({});
  });

  test("surfaces a rejected search", async () => {
    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query(true)
      .reply(400, falconError(400, "invalid filter expression"));

    await expect(
      invoke(listHosts, { ...params, filter: "nonsense::" }),
    ).rejects.toThrow(/status code 400/);
  });
});
