import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { listIssuesExamplePayload } from "../../examplePayloads/assurance";
import { catalystFixture, queryOf, recordRequest } from "../../testHelpers";
import { listIssues } from "./listIssues";

const SITE_ID = "a1b2c3d4-e5f6-4708-9a0b-1c2d3e4f5a6b";
const DEVICE_ID = "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d";
const PATH = `${INTENT_API_BASE}/issues`;

const inputs = {
  siteId: SITE_ID,
  deviceId: DEVICE_ID,
  filters: {
    startTime: 1735689600000,
    endTime: 1735776000000,
    macAddress: undefined,
    priority: undefined,
    issueStatus: "ACTIVE",
    aiDriven: undefined,
  },
};

describe("listIssues", () => {
  afterEach(() => nock.cleanAll());

  test("lifts the filter group onto the query alongside the site and device", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({
        startTime: "1735689600000",
        endTime: "1735776000000",
        siteId: SITE_ID,
        deviceId: DEVICE_ID,
        issueStatus: "ACTIVE",
      })
      .reply(200, listIssuesExamplePayload.data);

    const { result } = await invoke(listIssues, { connection, ...inputs });

    expect(result.data).toEqual(listIssuesExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(true).reply(500, { message: "internal error" });

    await expect(
      invoke(listIssues, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("listIssues request construction", () => {
  afterEach(() => nock.cleanAll());

  test("omits every unset filter from the query", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope.get(`${INTENT_API_BASE}/issues`).query(true).reply(200, sent.reply);

    await invoke(listIssues, {
      connection,
      siteId: undefined,
      deviceId: undefined,
      filters: {
        startTime: undefined,
        endTime: undefined,
        macAddress: undefined,
        priority: undefined,
        issueStatus: undefined,
        aiDriven: undefined,
      },
    });

    expect(sent.requests).toHaveLength(1);
    expect(queryOf(sent.requests[0].uri)).toEqual({});
  });
});
