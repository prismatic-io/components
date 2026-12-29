import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import {
  searchIntelActorsExamplePayload,
  searchIntelIndicatorsExamplePayload,
  searchIntelReportsExamplePayload,
} from "../../examplePayloads/threatIntel";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { searchIntelActors } from "./searchIntelActors";
import { searchIntelIndicators } from "./searchIntelIndicators";
import { searchIntelReports } from "./searchIntelReports";

const sharedParams = {
  connection: testConnection,
  filter: "malicious_confidence:'high'",
  query: "ransomware",
  fetchAll: false,
  pagination: { limit: 100, offset: 0 },
  sort: undefined,
};

const EXPECTED_SHARED_QUERY = {
  filter: "malicious_confidence:'high'",
  q: "ransomware",
  limit: "100",
  offset: "0",
};

afterEach(() => {
  nock.cleanAll();
});

describe("searchIntelActors", () => {
  const path = "/intel/combined/actors/v1";

  test("searches the actors endpoint with the shared parameters", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(path)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, searchIntelActorsExamplePayload.data);

    const { result } = await invoke(searchIntelActors, {
      ...sharedParams,
      fields: [] as string[],
    });

    expect(result.data).toEqual(searchIntelActorsExamplePayload.data);
    expect(query).toEqual(EXPECTED_SHARED_QUERY);
  });

  test("sends a Fields selection as a repeated array parameter", async () => {
    let query: Record<string, unknown> = {};

    nock(FALCON_BASE)
      .get(path)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, searchIntelActorsExamplePayload.data);

    await invoke(searchIntelActors, {
      ...sharedParams,
      fields: ["__basic__"],
    });

    expect(query["fields"]).toBe("__basic__");
    expect(query["fields[]"]).toBeUndefined();
  });

  test("sends no optional parameters when every optional input is omitted", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(path)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, searchIntelActorsExamplePayload.data);

    await invoke(searchIntelActors, {
      connection: testConnection,
      filter: undefined,
      query: undefined,
      fetchAll: false,
      pagination: { limit: undefined, offset: undefined },
      sort: undefined,
      fields: [] as string[],
    });

    expect(query).toEqual({});
  });

  test("surfaces a rejected search", async () => {
    nock(FALCON_BASE)
      .get(path)
      .query(true)
      .reply(400, falconError(400, "invalid filter expression"));

    await expect(
      invoke(searchIntelActors, {
        ...sharedParams,
        filter: "nonsense::",
        fields: [] as string[],
      }),
    ).rejects.toThrow(/status code 400/);
  });
});

describe("searchIntelIndicators", () => {
  const path = "/intel/combined/indicators/v1";

  test("searches the indicators endpoint with its relation flags", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(path)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, searchIntelIndicatorsExamplePayload.data);

    const { result } = await invoke(searchIntelIndicators, {
      ...sharedParams,
      includeDeleted: false,
      includeRelations: true,
    });

    expect(result.data).toEqual(searchIntelIndicatorsExamplePayload.data);
    expect(query).toEqual({
      ...EXPECTED_SHARED_QUERY,
      include_deleted: "false",
      include_relations: "true",
    });
  });

  test("sends no optional parameters when every optional input is omitted", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(path)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, searchIntelIndicatorsExamplePayload.data);

    await invoke(searchIntelIndicators, {
      connection: testConnection,
      filter: undefined,
      query: undefined,
      fetchAll: false,
      pagination: { limit: undefined, offset: undefined },
      sort: undefined,
      includeDeleted: false,
      includeRelations: false,
    });

    expect(query).toEqual({
      include_deleted: "false",
      include_relations: "false",
    });
  });

  test("surfaces a rejected search", async () => {
    nock(FALCON_BASE)
      .get(path)
      .query(true)
      .reply(400, falconError(400, "invalid filter expression"));

    await expect(
      invoke(searchIntelIndicators, {
        ...sharedParams,
        filter: "nonsense::",
        includeDeleted: false,
        includeRelations: false,
      }),
    ).rejects.toThrow(/status code 400/);
  });
});

describe("searchIntelReports", () => {
  const path = "/intel/combined/reports/v1";

  test("searches the reports endpoint with the shared parameters", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(path)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, searchIntelReportsExamplePayload.data);

    const { result } = await invoke(searchIntelReports, {
      ...sharedParams,
      fields: [] as string[],
    });

    expect(result.data).toEqual(searchIntelReportsExamplePayload.data);
    expect(query).toEqual(EXPECTED_SHARED_QUERY);
  });

  test("sends no optional parameters when every optional input is omitted", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(path)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, searchIntelReportsExamplePayload.data);

    await invoke(searchIntelReports, {
      connection: testConnection,
      filter: undefined,
      query: undefined,
      fetchAll: false,
      pagination: { limit: undefined, offset: undefined },
      sort: undefined,
      fields: [] as string[],
    });

    expect(query).toEqual({});
  });

  test("surfaces a rejected search", async () => {
    nock(FALCON_BASE)
      .get(path)
      .query(true)
      .reply(400, falconError(400, "invalid filter expression"));

    await expect(
      invoke(searchIntelReports, {
        ...sharedParams,
        filter: "nonsense::",
        fields: [] as string[],
      }),
    ).rejects.toThrow(/status code 400/);
  });
});
