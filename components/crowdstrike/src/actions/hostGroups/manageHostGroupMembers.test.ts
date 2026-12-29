import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { manageHostGroupMembersExamplePayload } from "../../examplePayloads/hostGroups";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { manageHostGroupMembers } from "./manageHostGroupMembers";
import { getHostGroupExamplePayload } from "../../examplePayloads/hostGroups";

const hostGroupExample = getHostGroupExamplePayload.data
  .resources?.[0] as Record<string, string>;

const GROUP_ACTIONS_PATH = "/devices/entities/host-group-actions/v1";

const params = {
  connection: testConnection,
  hostGroupId: hostGroupExample.id,
  action: "add-hosts",
  hostIds: [
    "0123456789abcdef0123456789abcdef",
    "fedcba9876543210fedcba9876543210",
  ],
};

afterEach(() => {
  nock.cleanAll();
});

describe("manageHostGroupMembers", () => {
  test("renders the selected hosts into an individually quoted device filter", async () => {
    let body: Record<string, unknown> = {};
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .post(GROUP_ACTIONS_PATH, (actual) => {
        body = actual as Record<string, string>;
        return true;
      })
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, manageHostGroupMembersExamplePayload.data);

    const { result } = await invoke(manageHostGroupMembers, params);

    expect(query.action_name).toBe("add-hosts");
    expect(body).toEqual({
      ids: [hostGroupExample.id],
      action_parameters: [
        {
          name: "filter",
          value:
            "(device_id:['0123456789abcdef0123456789abcdef','fedcba9876543210fedcba9876543210'])",
        },
      ],
    });
    expect(result.data).toEqual(manageHostGroupMembersExamplePayload.data);
  });

  test("escapes quotes and backslashes in a host ID so they cannot end the filter literal", async () => {
    let body: Record<string, unknown> = {};

    nock(FALCON_BASE)
      .post(GROUP_ACTIONS_PATH, (actual) => {
        body = actual as Record<string, unknown>;
        return true;
      })
      .query(true)
      .reply(200, manageHostGroupMembersExamplePayload.data);

    await invoke(manageHostGroupMembers, {
      ...params,
      hostIds: ["O'Brien #1?"],
    });

    expect(body).toEqual({
      ids: [hostGroupExample.id],
      action_parameters: [
        { name: "filter", value: "(device_id:['O\\'Brien #1?'])" },
      ],
    });
  });

  test("refuses an empty Host IDs list, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .post(GROUP_ACTIONS_PATH)
      .query(true)
      .reply(200, manageHostGroupMembersExamplePayload.data);

    await expect(
      invoke(manageHostGroupMembers, { ...params, hostIds: [] }),
    ).rejects.toThrow(/Host IDs requires at least one value/);
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces a rejected membership change", async () => {
    nock(FALCON_BASE)
      .post(GROUP_ACTIONS_PATH)
      .query(true)
      .reply(400, falconError(400, "group is not a static group"));

    await expect(invoke(manageHostGroupMembers, params)).rejects.toThrow(
      /status code 400/,
    );
  });
});
