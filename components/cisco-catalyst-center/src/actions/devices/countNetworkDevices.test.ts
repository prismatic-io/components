import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { countNetworkDevicesExamplePayload } from "../../examplePayloads/devices";
import { catalystFixture, queryOf, recordRequest } from "../../testHelpers";
import { countNetworkDevices } from "./countNetworkDevices";

const PATH = `${INTENT_API_BASE}/network-device/count`;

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

const inputs = { filters: { ...blankFilters, family: "Routers" } };

describe("countNetworkDevices", () => {
  afterEach(() => nock.cleanAll());

  test("passes the filters through as query parameters", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({ family: "Routers" })
      .reply(200, countNetworkDevicesExamplePayload.data);

    const { result } = await invoke(countNetworkDevices, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(countNetworkDevicesExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(true).reply(500, { message: "internal error" });

    await expect(
      invoke(countNetworkDevices, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("countNetworkDevices request construction", () => {
  afterEach(() => nock.cleanAll());

  test("omits every unset filter from the query", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get(`${INTENT_API_BASE}/network-device/count`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(countNetworkDevices, { connection, filters: blankFilters });

    expect(sent.requests).toHaveLength(1);
    expect(queryOf(sent.requests[0].uri)).toEqual({});
  });
});
