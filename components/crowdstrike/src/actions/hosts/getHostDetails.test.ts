import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { getHostDetailsExamplePayload } from "../../examplePayloads/hosts";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { getHostDetails } from "./getHostDetails";

const deviceExample = getHostDetailsExamplePayload.data
  .resources?.[0] as Record<string, string>;

const DEVICES_PATH = "/devices/entities/devices/v2";

afterEach(() => {
  nock.cleanAll();
});

describe("getHostDetails", () => {
  test("returns the device records for the requested agent IDs", async () => {
    let query: Record<string, unknown> = {};

    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, getHostDetailsExamplePayload.data);

    const { result } = await invoke(getHostDetails, {
      connection: testConnection,
      hostIds: [deviceExample.device_id],
    });

    expect(result.data).toEqual(getHostDetailsExamplePayload.data);
    expect(query["ids"]).toBe(deviceExample.device_id);
    expect(query["ids[]"]).toBeUndefined();
  });

  test("refuses an empty Host IDs list, before any request", async () => {
    const scope = nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query(true)
      .reply(200, getHostDetailsExamplePayload.data);

    await expect(
      invoke(getHostDetails, { connection: testConnection, hostIds: [] }),
    ).rejects.toThrow(/Host IDs requires at least one value/);
    expect(scope.isDone()).toBe(false);
  });

  test("returns the hosts it found and the unknown IDs in errors when Falcon answers 400", async () => {
    const partial = {
      resources: [deviceExample],
      errors: [
        {
          code: 400,
          message: "invalid device id [ffffffffffffffffffffffffffffffff]",
        },
      ],
    };
    nock(FALCON_BASE).get(DEVICES_PATH).query(true).reply(400, partial);

    const { result } = await invoke(getHostDetails, {
      connection: testConnection,
      hostIds: [deviceExample.device_id, "ffffffffffffffffffffffffffffffff"],
    });

    expect(result.data).toEqual(partial);
  });

  test("rejects an HTTP 400 whose resources are empty, as when every ID is unknown", async () => {
    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query(true)
      .reply(400, {
        resources: [],
        errors: [
          {
            code: 400,
            message: "invalid device id [ffffffffffffffffffffffffffffffff]",
          },
        ],
      });

    await expect(
      invoke(getHostDetails, {
        connection: testConnection,
        hostIds: ["ffffffffffffffffffffffffffffffff"],
      }),
    ).rejects.toThrow(/status code 400/);
  });

  test("rejects a 404 even when its body carries resources", async () => {
    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query(true)
      .reply(404, {
        resources: [deviceExample],
        errors: [{ code: 404, message: "device not found" }],
      });

    await expect(
      invoke(getHostDetails, {
        connection: testConnection,
        hostIds: [deviceExample.device_id],
      }),
    ).rejects.toThrow(/status code 404/);
  });

  test("surfaces a rejected lookup", async () => {
    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query(true)
      .reply(404, falconError(404, "device not found"));

    await expect(
      invoke(getHostDetails, {
        connection: testConnection,
        hostIds: ["missing"],
      }),
    ).rejects.toThrow(/status code 404/);
  });
});
