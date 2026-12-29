import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { listHostGroupMembersExamplePayload } from "../../examplePayloads/hostGroups";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { listHostGroupMembers } from "./listHostGroupMembers";
import { getHostGroupExamplePayload } from "../../examplePayloads/hostGroups";

const hostGroupExample = getHostGroupExamplePayload.data
  .resources?.[0] as Record<string, string>;

const MEMBERS_PATH = "/devices/combined/host-group-members/v1";

const params = {
  connection: testConnection,
  hostGroupId: hostGroupExample.id,
  filter: undefined,
  fetchAll: false,
  pagination: { limit: 100, offset: 0 },
  sort: undefined,
};

afterEach(() => {
  nock.cleanAll();
});

describe("listHostGroupMembers", () => {
  test("returns the device records for the group's members", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(MEMBERS_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, listHostGroupMembersExamplePayload.data);

    const { result } = await invoke(listHostGroupMembers, params);

    expect(result.data).toEqual(listHostGroupMembersExamplePayload.data);
    expect(query).toEqual({
      id: hostGroupExample.id,
      limit: "100",
      offset: "0",
    });
  });

  test("sends no optional parameters when every optional input is omitted", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(MEMBERS_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, listHostGroupMembersExamplePayload.data);

    await invoke(listHostGroupMembers, {
      ...params,
      filter: undefined,
      sort: undefined,
      pagination: { limit: undefined, offset: undefined },
    });

    expect(query).toEqual({ id: hostGroupExample.id });
  });

  test("surfaces a rejected search", async () => {
    nock(FALCON_BASE)
      .get(MEMBERS_PATH)
      .query(true)
      .reply(404, falconError(404, "host group not found"));

    await expect(
      invoke(listHostGroupMembers, { ...params, hostGroupId: "missing" }),
    ).rejects.toThrow(/status code 404/);
  });
});
