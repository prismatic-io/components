import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { initSessionExamplePayload } from "../../examplePayloads/realTimeResponse";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { initSession } from "./initSession";
import { getHostDetailsExamplePayload } from "../../examplePayloads/hosts";

const deviceExample = getHostDetailsExamplePayload.data
  .resources?.[0] as Record<string, string>;

const SESSIONS_PATH = "/real-time-response/entities/sessions/v1";

afterEach(() => {
  nock.cleanAll();
});

describe("initSession", () => {
  test("opens a session against the host", async () => {
    let body: Record<string, unknown> = {};

    nock(FALCON_BASE)
      .post(SESSIONS_PATH, (actual) => {
        body = actual as Record<string, string>;
        return true;
      })
      .reply(200, initSessionExamplePayload.data);

    const { result } = await invoke(initSession, {
      connection: testConnection,
      hostId: deviceExample.device_id,
      queueOffline: false,
    });

    expect(body).toEqual({
      device_id: deviceExample.device_id,
      queue_offline: false,
    });
    expect(result.data).toEqual(initSessionExamplePayload.data);
  });

  test("surfaces a rejected session request", async () => {
    nock(FALCON_BASE)
      .post(SESSIONS_PATH)
      .reply(400, falconError(400, "host is offline"));

    await expect(
      invoke(initSession, {
        connection: testConnection,
        hostId: deviceExample.device_id,
        queueOffline: false,
      }),
    ).rejects.toThrow(/status code 400/);
  });
});
