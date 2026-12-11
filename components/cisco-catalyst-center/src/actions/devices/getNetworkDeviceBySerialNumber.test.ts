import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getNetworkDeviceBySerialNumberExamplePayload } from "../../examplePayloads/devices";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { getNetworkDeviceBySerialNumber } from "./getNetworkDeviceBySerialNumber";

const SERIAL_NUMBER = "FXS2231Q1ZY";
const PATH = `${INTENT_API_BASE}/network-device/serial-number/${SERIAL_NUMBER}`;

const inputs = { serialNumber: SERIAL_NUMBER };

describe("getNetworkDeviceBySerialNumber", () => {
  afterEach(() => nock.cleanAll());

  test("looks the device up by serial number", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .reply(200, getNetworkDeviceBySerialNumberExamplePayload.data);

    const { result } = await invoke(getNetworkDeviceBySerialNumber, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(
      getNetworkDeviceBySerialNumberExamplePayload.data,
    );
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(404, { message: "device not found" });

    await expect(
      invoke(getNetworkDeviceBySerialNumber, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("getNetworkDeviceBySerialNumber request construction", () => {
  afterEach(() => nock.cleanAll());

  test("encodes a free-text serialNumber in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get((uri) =>
        uri.startsWith(`${INTENT_API_BASE}/network-device/serial-number/`),
      )
      .query(true)
      .reply(200, sent.reply);

    await invoke(getNetworkDeviceBySerialNumber, {
      connection,
      serialNumber: FREE_TEXT,
    });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/network-device/serial-number/${FREE_TEXT_ENCODED}`,
    ]);
  });
});
