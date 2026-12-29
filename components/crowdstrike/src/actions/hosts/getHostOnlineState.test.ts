import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { getHostOnlineStateExamplePayload } from "../../examplePayloads/hosts";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { getHostOnlineState } from "./getHostOnlineState";
import { getHostDetailsExamplePayload } from "../../examplePayloads/hosts";

const deviceExample = getHostDetailsExamplePayload.data
  .resources?.[0] as Record<string, string>;

const ONLINE_STATE_PATH = "/devices/entities/online-state/v1";

afterEach(() => {
  nock.cleanAll();
});

describe("getHostOnlineState", () => {
  test("returns the online state for the requested agent IDs", async () => {
    nock(FALCON_BASE)
      .get(ONLINE_STATE_PATH)
      .query({ ids: deviceExample.device_id })
      .reply(200, getHostOnlineStateExamplePayload.data);

    const { result } = await invoke(getHostOnlineState, {
      connection: testConnection,
      hostIds: [deviceExample.device_id],
    });

    expect(result.data).toEqual(getHostOnlineStateExamplePayload.data);
  });

  test("refuses an empty Host IDs list, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .get(ONLINE_STATE_PATH)
      .query(true)
      .reply(200, getHostOnlineStateExamplePayload.data);

    await expect(
      invoke(getHostOnlineState, { connection: testConnection, hostIds: [] }),
    ).rejects.toThrow(/Host IDs requires at least one value/);
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces a rejected lookup", async () => {
    nock(FALCON_BASE)
      .get(ONLINE_STATE_PATH)
      .query(true)
      .reply(400, falconError(400, "invalid device id"));

    await expect(
      invoke(getHostOnlineState, {
        connection: testConnection,
        hostIds: ["nope"],
      }),
    ).rejects.toThrow(/status code 400/);
  });
});
