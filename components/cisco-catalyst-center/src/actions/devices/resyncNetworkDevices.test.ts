import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { resyncNetworkDevicesExamplePayload } from "../../examplePayloads/devices";
import { catalystFixture, queryOf, recordRequest } from "../../testHelpers";
import { resyncNetworkDevices } from "./resyncNetworkDevices";

const DEVICE_ID = "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d";
const PATH = `${INTENT_API_BASE}/network-device/sync`;

const inputs = { deviceIds: [DEVICE_ID], forceSync: true };

describe("resyncNetworkDevices", () => {
  afterEach(() => nock.cleanAll());

  test("puts the bare device ID array with forceSync on the query", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .put(PATH, [DEVICE_ID])
      .query({ forceSync: "true" })
      .reply(200, resyncNetworkDevicesExamplePayload.data);

    const { result } = await invoke(resyncNetworkDevices, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(resyncNetworkDevicesExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .put(PATH)
      .query(true)
      .reply(409, { message: "collection in progress" });

    await expect(
      invoke(resyncNetworkDevices, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("resyncNetworkDevices request construction", () => {
  afterEach(() => nock.cleanAll());

  test("sends forceSync=false when the checkbox is unchecked", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .put(`${INTENT_API_BASE}/network-device/sync`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(resyncNetworkDevices, {
      connection,
      deviceIds: ["1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d"],
      forceSync: false,
    });

    expect(sent.requests).toHaveLength(1);
    expect(queryOf(sent.requests[0].uri)).toEqual({ forceSync: "false" });
  });
});

describe("resyncNetworkDevices empty list", () => {
  afterEach(() => nock.cleanAll());

  test.each([
    [[]],
    [undefined],
  ])("refuses Device IDs of %j before contacting the appliance", async (empty) => {
    const { connection, scope } = catalystFixture();

    await expect(
      invoke(resyncNetworkDevices, {
        connection,
        forceSync: true,
        deviceIds: empty as never,
      }),
    ).rejects.toThrow("Device IDs must contain at least one value.");

    expect(scope.isDone()).toBe(false);
  });
});
