import { invokeDataSource } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { FALCON_BASE, testConnection } from "../testHelpers";
import { selectHostGroup } from "./selectHostGroup";
import { getHostGroupExamplePayload } from "../examplePayloads";

const hostGroupExample = getHostGroupExamplePayload.data
  .resources?.[0] as Record<string, string>;

const HOST_GROUPS_PATH = "/devices/combined/host-groups/v1";

afterEach(() => {
  nock.cleanAll();
});

describe("selectHostGroup", () => {
  test("returns label/key pairs, name qualified by group type", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(HOST_GROUPS_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, { resources: [hostGroupExample] });

    const { result } = await invokeDataSource(selectHostGroup, {
      connection: testConnection,
    });

    expect(result).toEqual([
      { label: "Finance Workstations (dynamic)", key: hostGroupExample.id },
    ]);
    expect(query).toEqual({ limit: "500", sort: "name.asc" });
  });

  test("pages past the first 500 groups so later names stay selectable", async () => {
    const queries: Record<string, string>[] = [];
    const recordQuery = (actual: object) => {
      queries.push(actual as Record<string, string>);
      return true;
    };

    nock(FALCON_BASE)
      .get(HOST_GROUPS_PATH)
      .query(recordQuery)
      .reply(200, {
        resources: [hostGroupExample],
        meta: { pagination: { offset: 0, limit: 500, total: 2 } },
      });
    nock(FALCON_BASE)
      .get(HOST_GROUPS_PATH)
      .query(recordQuery)
      .reply(200, {
        resources: [{ ...hostGroupExample, id: "second-group" }],
        meta: { pagination: { offset: 1, limit: 500, total: 2 } },
      });

    const { result } = await invokeDataSource(selectHostGroup, {
      connection: testConnection,
    });

    expect(result).toHaveLength(2);
    expect(queries[1]).toEqual({ limit: "500", offset: "1", sort: "name.asc" });
  });

  test("omits the group type suffix when the group does not report one", async () => {
    const { group_type: _dropped, ...withoutType } = hostGroupExample;

    nock(FALCON_BASE)
      .get(HOST_GROUPS_PATH)
      .query(true)
      .reply(200, { resources: [withoutType] });

    const { result } = await invokeDataSource(selectHostGroup, {
      connection: testConnection,
    });

    expect(result).toEqual([
      { label: "Finance Workstations", key: hostGroupExample.id },
    ]);
  });

  test("returns an empty picklist when the tenant has no host groups", async () => {
    nock(FALCON_BASE)
      .get(HOST_GROUPS_PATH)
      .query(true)
      .reply(200, { resources: [] });

    const { result } = await invokeDataSource(selectHostGroup, {
      connection: testConnection,
    });

    expect(result).toEqual([]);
  });
});
