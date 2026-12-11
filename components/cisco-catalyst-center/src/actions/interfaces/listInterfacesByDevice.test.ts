import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { listInterfacesByDeviceExamplePayload } from "../../examplePayloads/interfaces";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { listInterfacesByDevice } from "./listInterfacesByDevice";

const DEVICE_ID = "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d";
const PATH = `${INTENT_API_BASE}/interface/network-device/${DEVICE_ID}`;

const inputs = { deviceId: DEVICE_ID };

describe("listInterfacesByDevice", () => {
  afterEach(() => nock.cleanAll());

  test("lists the interfaces on one device", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, listInterfacesByDeviceExamplePayload.data);

    const { result } = await invoke(listInterfacesByDevice, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(listInterfacesByDeviceExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(404, { message: "device not found" });

    await expect(
      invoke(listInterfacesByDevice, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("listInterfacesByDevice request construction", () => {
  afterEach(() => nock.cleanAll());

  test("encodes a free-text deviceId in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get((uri) =>
        uri.startsWith(`${INTENT_API_BASE}/interface/network-device/`),
      )
      .query(true)
      .reply(200, sent.reply);

    await invoke(listInterfacesByDevice, { connection, deviceId: FREE_TEXT });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/interface/network-device/${FREE_TEXT_ENCODED}`,
    ]);
  });
});
