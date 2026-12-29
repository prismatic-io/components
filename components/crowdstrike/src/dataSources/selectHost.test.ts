import { invokeDataSource } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { FALCON_BASE, testConnection } from "../testHelpers";
import { selectHost } from "./selectHost";
import { getHostDetailsExamplePayload } from "../examplePayloads";

const deviceExample = getHostDetailsExamplePayload.data
  .resources?.[0] as Record<string, string>;

const DEVICES_PATH = "/devices/combined/devices/v1";

afterEach(() => {
  nock.cleanAll();
});

describe("selectHost", () => {
  test("returns label/key pairs, hostname qualified by platform", async () => {
    let query: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query((actual) => {
        query = actual as Record<string, string>;
        return true;
      })
      .reply(200, { resources: [deviceExample] });

    const { result } = await invokeDataSource(selectHost, {
      connection: testConnection,
    });

    expect(result).toEqual([
      { label: "FINANCE-WS-01 (Windows)", key: deviceExample.device_id },
    ]);
    expect(query).toEqual({ limit: "500", sort: "hostname.asc" });
  });

  test("pages past the first 500 hosts so later hostnames stay selectable", async () => {
    const queries: Record<string, string>[] = [];
    const recordQuery = (actual: object) => {
      queries.push(actual as Record<string, string>);
      return true;
    };

    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query(recordQuery)
      .reply(200, {
        resources: [deviceExample],
        meta: {
          pagination: { offset: "", limit: 500, total: 2, next: "page-2" },
        },
      });
    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query(recordQuery)
      .reply(200, {
        resources: [{ ...deviceExample, device_id: "second-device" }],
        meta: {
          pagination: { offset: "page-2", limit: 500, total: 2, next: "" },
        },
      });

    const { result } = await invokeDataSource(selectHost, {
      connection: testConnection,
    });

    expect(result).toHaveLength(2);
    expect(queries[1]).toEqual({
      limit: "500",
      offset: "page-2",
      sort: "hostname.asc",
    });
  });

  test("falls back to the device ID when a host reports no hostname", async () => {
    const { hostname: _dropped, ...withoutHostname } = deviceExample;

    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query(true)
      .reply(200, { resources: [withoutHostname] });

    const { result } = await invokeDataSource(selectHost, {
      connection: testConnection,
    });

    expect(result).toEqual([
      { label: deviceExample.device_id, key: deviceExample.device_id },
    ]);
  });

  test("omits the platform suffix when the platform is unknown", async () => {
    const { platform_name: _dropped, ...withoutPlatform } = deviceExample;

    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query(true)
      .reply(200, { resources: [withoutPlatform] });

    const { result } = await invokeDataSource(selectHost, {
      connection: testConnection,
    });

    expect(result).toEqual([
      { label: "FINANCE-WS-01", key: deviceExample.device_id },
    ]);
  });

  test("returns an empty picklist when the tenant has no hosts", async () => {
    nock(FALCON_BASE)
      .get(DEVICES_PATH)
      .query(true)
      .reply(200, { resources: [] });

    const { result } = await invokeDataSource(selectHost, {
      connection: testConnection,
    });

    expect(result).toEqual([]);
  });
});
