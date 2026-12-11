import { invokeDataSource } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { DEFAULT_PAGE_SIZE, INTENT_API_BASE } from "../constants";
import { listNetworkDevicesExamplePayload } from "../examplePayloads/devices";
import { catalystFixture } from "../testHelpers";
import { selectNetworkDevice } from "./selectNetworkDevice";

const PATH = `${INTENT_API_BASE}/network-device`;
const FULL_PAGE = { offset: "1", limit: `${DEFAULT_PAGE_SIZE}` };

describe("selectNetworkDevice", () => {
  afterEach(() => nock.cleanAll());

  test("returns key and label elements for every device", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query(FULL_PAGE)
      .reply(200, listNetworkDevicesExamplePayload.data);

    const { result } = await invokeDataSource(selectNetworkDevice, {
      connection,
    });

    expect(result).toEqual([
      {
        key: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
        label: "border-router-01",
      },
    ]);
    for (const element of result) {
      expect(element).toHaveProperty("key");
      expect(element).toHaveProperty("label");
    }
    expect(scope.isDone()).toBe(true);
  });

  test("falls back through the identifiers a device may be missing", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query(FULL_PAGE)
      .reply(200, {
        response: [
          { id: "device-1", hostname: "", managementIpAddress: "10.10.20.51" },
          { id: "device-2", serialNumber: "FXS2231Q1ZY" },
          { id: "device-3" },
        ],
      });

    const { result } = await invokeDataSource(selectNetworkDevice, {
      connection,
    });

    expect(result).toEqual([
      { key: "device-1", label: "10.10.20.51" },
      { key: "device-2", label: "FXS2231Q1ZY" },
      { key: "device-3", label: "device-3" },
    ]);
  });

  test("returns an empty list when the inventory is empty", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(FULL_PAGE).reply(200, { response: [] });

    const { result } = await invokeDataSource(selectNetworkDevice, {
      connection,
    });

    expect(result).toEqual([]);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(true).reply(500, { message: "internal error" });

    await expect(
      invokeDataSource(selectNetworkDevice, { connection }),
    ).rejects.toThrow();
  });
});
