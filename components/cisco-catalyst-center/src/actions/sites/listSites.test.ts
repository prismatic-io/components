import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { listSitesExamplePayload } from "../../examplePayloads/sites";
import { catalystFixture, queryOf, recordRequest } from "../../testHelpers";
import { listSites } from "./listSites";

const SITE_ID = "a1b2c3d4-e5f6-4708-9a0b-1c2d3e4f5a6b";
const SITE_NAME = "Global/San Jose/Building 24";
const PATH = `${INTENT_API_BASE}/site`;

const inputs = {
  fetchAll: false,
  pagination: { offset: 1, limit: 2 },
  siteName: SITE_NAME,
  siteId: SITE_ID,
  siteType: "building",
};

describe("listSites", () => {
  afterEach(() => nock.cleanAll());

  test("maps the name and type filters onto the endpoint's parameter names", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({
        name: SITE_NAME,
        siteId: SITE_ID,
        type: "building",
        offset: "1",
        limit: "2",
      })
      .reply(200, listSitesExamplePayload.data);

    const { result } = await invoke(listSites, { connection, ...inputs });

    expect(result.data).toEqual(listSitesExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(true).reply(500, { message: "internal error" });

    await expect(
      invoke(listSites, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("listSites request construction", () => {
  afterEach(() => nock.cleanAll());

  test("sends only the page window when no filter is set", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({ response: [] });
    scope.get(`${INTENT_API_BASE}/site`).query(true).reply(200, sent.reply);

    await invoke(listSites, {
      connection,
      fetchAll: false,
      pagination: { offset: undefined, limit: undefined },
      siteName: undefined,
      siteId: undefined,
      siteType: undefined,
    });

    expect(sent.requests).toHaveLength(1);
    expect(queryOf(sent.requests[0].uri)).toEqual({
      offset: "1",
      limit: "500",
    });
  });
});
