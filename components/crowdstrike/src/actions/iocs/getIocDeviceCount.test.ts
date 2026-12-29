import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { getIocDeviceCountExamplePayload } from "../../examplePayloads/iocs";
import { falconError, FALCON_BASE, testConnection } from "../../testHelpers";
import { getIocDeviceCount } from "./getIocDeviceCount";
import { getIocExamplePayload } from "../../examplePayloads/iocs";

const iocExample = getIocExamplePayload.data.resources?.[0] as Record<
  string,
  string
>;

const DEVICE_COUNT_PATH = "/iocs/aggregates/indicators/device-count/v1";

afterEach(() => {
  nock.cleanAll();
});

describe("getIocDeviceCount", () => {
  test("returns how many hosts have observed the indicator", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(DEVICE_COUNT_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, getIocDeviceCountExamplePayload.data);

    const { result } = await invoke(getIocDeviceCount, {
      connection: testConnection,
      type: "sha256",
      value: iocExample.value,
    });

    expect(query).toEqual({ type: "sha256", value: iocExample.value });
    expect(result.data).toEqual(getIocDeviceCountExamplePayload.data);
  });

  test("returns a count of zero when no host has observed the indicator", async () => {
    const notFound = {
      meta: { query_time: 0.085, powered_by: "ioc-manager", trace_id: "t-404" },
      errors: [{ code: 404, message: "resource not found" }],
      resources: [],
    };
    nock(FALCON_BASE).get(DEVICE_COUNT_PATH).query(true).reply(404, notFound);

    const { result } = await invoke(getIocDeviceCount, {
      connection: testConnection,
      type: "domain",
      value: "unseen.example.com",
    });

    expect(result.data).toEqual({
      meta: notFound.meta,
      resources: [
        { type: "domain", value: "unseen.example.com", device_count: 0 },
      ],
    });
  });

  test("surfaces a 404 that is not Falcon's not-found answer", async () => {
    nock(FALCON_BASE)
      .get(DEVICE_COUNT_PATH)
      .query(true)
      .reply(404, "<html>Not Found</html>");

    await expect(
      invoke(getIocDeviceCount, {
        connection: testConnection,
        type: "domain",
        value: "unseen.example.com",
      }),
    ).rejects.toThrow(/status code 404/);
  });

  test("surfaces the gateway's 404 for a route it does not serve", async () => {
    nock(FALCON_BASE)
      .get(DEVICE_COUNT_PATH)
      .query(true)
      .reply(404, {
        meta: { trace_id: "t-gw" },
        errors: [
          {
            code: 404,
            message: "Not Found: Please provide trace-id='t-gw' to support",
          },
        ],
      });

    await expect(
      invoke(getIocDeviceCount, {
        connection: testConnection,
        type: "domain",
        value: "unseen.example.com",
      }),
    ).rejects.toThrow(/status code 404/);
  });

  test("surfaces a rejected lookup", async () => {
    nock(FALCON_BASE)
      .get(DEVICE_COUNT_PATH)
      .query(true)
      .reply(400, falconError(400, "invalid indicator type"));

    await expect(
      invoke(getIocDeviceCount, {
        connection: testConnection,
        type: "nonsense",
        value: iocExample.value,
      }),
    ).rejects.toThrow(/status code 400/);
  });
});
