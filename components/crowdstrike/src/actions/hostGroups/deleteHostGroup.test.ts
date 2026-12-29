import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { deleteHostGroupExamplePayload } from "../../examplePayloads/hostGroups";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { deleteHostGroup } from "./deleteHostGroup";
import { getHostGroupExamplePayload } from "../../examplePayloads/hostGroups";

const hostGroupExample = getHostGroupExamplePayload.data
  .resources?.[0] as Record<string, string>;

const HOST_GROUPS_PATH = "/devices/entities/host-groups/v1";

afterEach(() => {
  nock.cleanAll();
});

describe("deleteHostGroup", () => {
  test("deletes the requested groups", async () => {
    nock(FALCON_BASE)
      .delete(HOST_GROUPS_PATH)
      .query({ ids: hostGroupExample.id })
      .reply(200, deleteHostGroupExamplePayload.data);

    const { result } = await invoke(deleteHostGroup, {
      connection: testConnection,
      hostGroupIds: [hostGroupExample.id],
    });

    expect(result.data).toEqual(deleteHostGroupExamplePayload.data);
  });

  test("refuses an empty Host Group IDs list, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .delete(HOST_GROUPS_PATH)
      .query(true)
      .reply(200, deleteHostGroupExamplePayload.data);

    await expect(
      invoke(deleteHostGroup, { connection: testConnection, hostGroupIds: [] }),
    ).rejects.toThrow(/Host Group IDs requires at least one value/);
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces a rejected deletion", async () => {
    nock(FALCON_BASE)
      .delete(HOST_GROUPS_PATH)
      .query(true)
      .reply(400, falconError(400, "group is assigned to a policy"));

    await expect(
      invoke(deleteHostGroup, {
        connection: testConnection,
        hostGroupIds: [hostGroupExample.id],
      }),
    ).rejects.toThrow(/status code 400/);
  });
});
