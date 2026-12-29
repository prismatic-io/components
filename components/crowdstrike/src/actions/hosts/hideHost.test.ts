import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import {
  getHostDetailsExamplePayload,
  hideHostExamplePayload,
} from "../../examplePayloads/hosts";
import { FALCON_BASE, falconError, testConnection } from "../../testHelpers";
import { hideHost } from "./hideHost";

const deviceExample = getHostDetailsExamplePayload.data
  .resources?.[0] as Record<string, string>;

const ACTIONS_PATH = "/devices/entities/devices-actions/v2";

afterEach(() => {
  nock.cleanAll();
});

describe("hideHost", () => {
  test("posts the host IDs with its own action name", async () => {
    let query: Record<string, string> = {};
    let body: Record<string, unknown> = {};

    nock(FALCON_BASE)
      .post(ACTIONS_PATH, (actual) => {
        body = actual as Record<string, string>;
        return true;
      })
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, hideHostExamplePayload.data);

    const { result } = await invoke(hideHost, {
      connection: testConnection,
      hostIds: [deviceExample.device_id],
    });

    expect(query.action_name).toBe("hide_host");
    expect(body).toEqual({ ids: [deviceExample.device_id] });
    expect(result.data).toEqual(hideHostExamplePayload.data);
  });

  test("refuses an empty Host IDs list, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .post(ACTIONS_PATH)
      .query(true)
      .reply(200, hideHostExamplePayload.data);

    await expect(
      invoke(hideHost, { connection: testConnection, hostIds: [] }),
    ).rejects.toThrow(/Host IDs requires at least one value/);
    expect(scope.isDone()).toBe(false);
  });

  test("surfaces a rejected request", async () => {
    nock(FALCON_BASE)
      .post(ACTIONS_PATH)
      .query(true)
      .reply(400, falconError(400, "invalid device id"));

    await expect(
      invoke(hideHost, { connection: testConnection, hostIds: ["nope"] }),
    ).rejects.toThrow(/status code 400/);
  });
});
