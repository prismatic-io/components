import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getNetworkDeviceByIpExamplePayload } from "../../examplePayloads/devices";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { getNetworkDeviceByIp } from "./getNetworkDeviceByIp";

const IP_ADDRESS = "10.10.20.51";
const PATH = `${INTENT_API_BASE}/network-device/ip-address/${IP_ADDRESS}`;

const inputs = { ipAddress: IP_ADDRESS };

describe("getNetworkDeviceByIp", () => {
  afterEach(() => nock.cleanAll());

  test("looks the device up by management IP address", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, getNetworkDeviceByIpExamplePayload.data);

    const { result } = await invoke(getNetworkDeviceByIp, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(getNetworkDeviceByIpExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(404, { message: "device not found" });

    await expect(
      invoke(getNetworkDeviceByIp, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("getNetworkDeviceByIp request construction", () => {
  afterEach(() => nock.cleanAll());

  test("encodes a free-text ipAddress in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get((uri) =>
        uri.startsWith(`${INTENT_API_BASE}/network-device/ip-address/`),
      )
      .query(true)
      .reply(200, sent.reply);

    await invoke(getNetworkDeviceByIp, { connection, ipAddress: FREE_TEXT });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/network-device/ip-address/${FREE_TEXT_ENCODED}`,
    ]);
  });
});
