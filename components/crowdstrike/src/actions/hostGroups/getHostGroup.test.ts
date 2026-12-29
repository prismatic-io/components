import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { getHostGroupExamplePayload } from "../../examplePayloads/hostGroups";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { getHostGroup } from "./getHostGroup";

const hostGroupExample = getHostGroupExamplePayload.data
  .resources?.[0] as Record<string, string>;

const HOST_GROUPS_PATH = "/devices/entities/host-groups/v1";

afterEach(() => {
  nock.cleanAll();
});

describe("getHostGroup", () => {
  test("returns the full records for the requested groups", async () => {
    nock(FALCON_BASE)
      .get(HOST_GROUPS_PATH)
      .query({ ids: hostGroupExample.id })
      .reply(200, getHostGroupExamplePayload.data);

    const { result } = await invoke(getHostGroup, {
      connection: testConnection,
      hostGroupIds: [hostGroupExample.id],
    });

    expect(result.data).toEqual(getHostGroupExamplePayload.data);
  });

  test("refuses an empty Host Group IDs list, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .get(HOST_GROUPS_PATH)
      .query(true)
      .reply(200, getHostGroupExamplePayload.data);

    await expect(
      invoke(getHostGroup, { connection: testConnection, hostGroupIds: [] }),
    ).rejects.toThrow(/Host Group IDs requires at least one value/);
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces a rejected lookup", async () => {
    nock(FALCON_BASE)
      .get(HOST_GROUPS_PATH)
      .query(true)
      .reply(404, falconError(404, "host group not found"));

    await expect(
      invoke(getHostGroup, {
        connection: testConnection,
        hostGroupIds: ["missing"],
      }),
    ).rejects.toThrow(/status code 404/);
  });
});
