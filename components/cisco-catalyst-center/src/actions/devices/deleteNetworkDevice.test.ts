import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { deleteNetworkDeviceExamplePayload } from "../../examplePayloads/devices";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  queryOf,
  recordRequest,
} from "../../testHelpers";
import { deleteNetworkDevice } from "./deleteNetworkDevice";

const DEVICE_ID = "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d";
const PATH = `${INTENT_API_BASE}/network-device/${DEVICE_ID}`;

const inputs = { deviceId: DEVICE_ID, cleanConfig: true };

describe("deleteNetworkDevice", () => {
  afterEach(() => nock.cleanAll());

  test("sends cleanConfig as a query parameter", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .delete(PATH)
      .query({ cleanConfig: "true" })
      .reply(200, deleteNetworkDeviceExamplePayload.data);

    const { result } = await invoke(deleteNetworkDevice, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(deleteNetworkDeviceExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.delete(PATH).query(true).reply(404, { message: "device not found" });

    await expect(
      invoke(deleteNetworkDevice, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("deleteNetworkDevice request construction", () => {
  afterEach(() => nock.cleanAll());

  test("sends cleanConfig=false when the checkbox is unchecked", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .delete(`${INTENT_API_BASE}/network-device/1f4b5c6d`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(deleteNetworkDevice, {
      connection,
      deviceId: "1f4b5c6d",
      cleanConfig: false,
    });

    expect(sent.requests).toHaveLength(1);
    expect(queryOf(sent.requests[0].uri)).toEqual({ cleanConfig: "false" });
  });

  test("encodes a free-text deviceId in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .delete((uri) => uri.startsWith(`${INTENT_API_BASE}/network-device/`))
      .query(true)
      .reply(200, sent.reply);

    await invoke(deleteNetworkDevice, {
      connection,
      deviceId: FREE_TEXT,
      cleanConfig: false,
    });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/network-device/${FREE_TEXT_ENCODED}`,
    ]);
  });
});
