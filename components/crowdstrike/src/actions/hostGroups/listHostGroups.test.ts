import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { listHostGroupsExamplePayload } from "../../examplePayloads/hostGroups";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { listHostGroups } from "./listHostGroups";

const COMBINED_PATH = "/devices/combined/host-groups/v1";

const params = {
  connection: testConnection,
  filter: undefined,
  fetchAll: false,
  pagination: { limit: 100, offset: 0 },
  sort: "name.asc",
};

afterEach(() => {
  nock.cleanAll();
});

describe("listHostGroups", () => {
  test("returns one page of host group records", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, listHostGroupsExamplePayload.data);

    const { result } = await invoke(listHostGroups, params);

    expect(result.data).toEqual(listHostGroupsExamplePayload.data);
    expect(query).toEqual({ limit: "100", offset: "0", sort: "name.asc" });
  });

  test("sends no optional parameters when every optional input is omitted", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, listHostGroupsExamplePayload.data);

    await invoke(listHostGroups, {
      ...params,
      filter: undefined,
      sort: undefined,
      pagination: { limit: undefined, offset: undefined },
    });

    expect(query).toEqual({});
  });

  test("surfaces a rejected search", async () => {
    nock(FALCON_BASE)
      .get(COMBINED_PATH)
      .query(true)
      .reply(400, falconError(400, "invalid sort expression"));

    await expect(
      invoke(listHostGroups, { ...params, sort: "nonsense" }),
    ).rejects.toThrow(/status code 400/);
  });
});
