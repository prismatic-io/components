import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { listNetworkDevicesExamplePayload } from "../../examplePayloads/devices";
import { catalystFixture, queryOf, recordRequest } from "../../testHelpers";
import { listNetworkDevices } from "./listNetworkDevices";

const PATH = `${INTENT_API_BASE}/network-device`;

const blankFilters = {
  hostname: undefined,
  managementIpAddress: undefined,
  macAddress: undefined,
  serialNumber: undefined,
  family: undefined,
  series: undefined,
  type: undefined,
  role: undefined,
  reachabilityStatus: undefined,
  collectionStatus: undefined,
  softwareVersion: undefined,
  softwareType: undefined,
  platformId: undefined,
  locationName: undefined,
  associatedWlcIp: undefined,
  notSyncedForMinutes: undefined,
};

const inputs = {
  fetchAll: false,
  pagination: { offset: 1, limit: 2 },
  filters: { ...blankFilters, family: "Routers" },
};

describe("listNetworkDevices", () => {
  afterEach(() => nock.cleanAll());

  test("sends the filters and the one-based pagination window", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({ family: "Routers", offset: "1", limit: "2" })
      .reply(200, listNetworkDevicesExamplePayload.data);

    const { result } = await invoke(listNetworkDevices, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(listNetworkDevicesExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(true).reply(500, { message: "internal error" });

    await expect(
      invoke(listNetworkDevices, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("listNetworkDevices request construction", () => {
  afterEach(() => nock.cleanAll());

  test("sends only the page window when no filter is set", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({ response: [] });
    scope
      .get(`${INTENT_API_BASE}/network-device`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(listNetworkDevices, {
      connection,
      fetchAll: false,
      pagination: { offset: undefined, limit: undefined },
      filters: blankFilters,
    });

    expect(sent.requests).toHaveLength(1);
    expect(queryOf(sent.requests[0].uri)).toEqual({
      offset: "1",
      limit: "500",
    });
  });
});
