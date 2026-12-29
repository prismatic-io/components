import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { listVulnerabilitiesExamplePayload } from "../../examplePayloads/vulnerabilities";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { listVulnerabilities } from "./listVulnerabilities";

const COMBINED_PATH = "/spotlight/combined/vulnerabilities/v1";

const params = {
  connection: testConnection,
  filter: "status:'open'+cve.severity:'CRITICAL'",
  fetchAll: false,
  pagination: { limit: 100, after: undefined },
  sort: undefined,
  facet: [] as string[],
};

afterEach(() => {
  nock.cleanAll();
});

describe("listVulnerabilities", () => {
  test("returns one token-paged batch of vulnerability records", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, listVulnerabilitiesExamplePayload.data);

    const { result } = await invoke(listVulnerabilities, params);

    expect(result.data).toEqual(listVulnerabilitiesExamplePayload.data);
    expect(query).toEqual({
      filter: "status:'open'+cve.severity:'CRITICAL'",
      limit: "100",
    });
  });

  test("sends the requested facets alongside the filter", async () => {
    let query: Record<string, unknown> = {};

    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, listVulnerabilitiesExamplePayload.data);

    await invoke(listVulnerabilities, {
      ...params,
      facet: ["cve", "host_info"],
    });

    expect(query["facet"]).toEqual(["cve", "host_info"]);
    expect(query["facet[]"]).toBeUndefined();
  });

  test("sends no optional parameters when every optional input is omitted", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, listVulnerabilitiesExamplePayload.data);

    await invoke(listVulnerabilities, {
      ...params,
      sort: undefined,
      pagination: { limit: undefined, after: undefined },
      facet: [],
    });

    expect(query).toEqual({ filter: params.filter });
  });

  test("surfaces a rejected search", async () => {
    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query(true)
      .reply(400, falconError(400, "a filter is required"));

    await expect(
      invoke(listVulnerabilities, { ...params, filter: "nonsense::" }),
    ).rejects.toThrow(/status code 400/);
  });
});
