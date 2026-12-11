import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { updateSiteExamplePayload } from "../../examplePayloads/sites";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { updateSite } from "./updateSite";

const SITE_ID = "a1b2c3d4-e5f6-4708-9a0b-1c2d3e4f5a6b";
const PATH = `${INTENT_API_BASE}/site/${SITE_ID}`;

const areaValues = { name: "San Jose", parentName: "Global" };

describe("updateSite", () => {
  afterEach(() => nock.cleanAll());

  test("keys the body on the selected configuration", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .put(PATH, { type: "area", site: { area: areaValues } })
      .reply(200, updateSiteExamplePayload.data);

    const { result } = await invoke(updateSite, {
      connection,
      siteId: SITE_ID,
      siteDetails: { configuration: "area", values: areaValues },
    });

    expect(result.data).toEqual(updateSiteExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("nests floor fields under the floor key", async () => {
    const { connection, scope } = catalystFixture();
    const floorValues = {
      name: "Floor 3",
      parentName: "Global/San Jose/Building 24",
      rfModel: "Drywall Office Only",
      width: 100,
      length: 200,
      height: 10,
      floorNumber: 3,
    };
    scope
      .put(PATH, { type: "floor", site: { floor: floorValues } })
      .reply(200, updateSiteExamplePayload.data);

    const { result } = await invoke(updateSite, {
      connection,
      siteId: SITE_ID,
      siteDetails: { configuration: "floor", values: floorValues },
    });

    expect(result.data).toEqual(updateSiteExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("falls back to an area body for an unrecognized configuration", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .put(PATH, { type: "area", site: { area: areaValues } })
      .reply(200, updateSiteExamplePayload.data);

    const { result } = await invoke(updateSite, {
      connection,
      siteId: SITE_ID,
      siteDetails: {
        configuration: "campus" as "area",
        values: areaValues,
      },
    });

    expect(result.data).toEqual(updateSiteExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.put(PATH).reply(404, { message: "site not found" });

    await expect(
      invoke(updateSite, {
        connection,
        siteId: SITE_ID,
        siteDetails: { configuration: "area", values: areaValues },
      }),
    ).rejects.toThrow();
  });
});

describe("updateSite request construction", () => {
  afterEach(() => nock.cleanAll());

  test("omits the unset optional floor fields from the body", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .put(`${INTENT_API_BASE}/site/1f4b5c6d`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(updateSite, {
      connection,
      siteId: "1f4b5c6d",
      siteDetails: {
        configuration: "floor",
        values: {
          name: "Floor 3",
          parentName: "Global/San Jose/Building 24",
          rfModel: undefined,
          width: undefined,
          length: undefined,
          height: undefined,
          floorNumber: undefined,
        },
      },
    });

    expect(sent.requests).toHaveLength(1);
    expect(sent.requests[0].body).toEqual({
      type: "floor",
      site: {
        floor: { name: "Floor 3", parentName: "Global/San Jose/Building 24" },
      },
    });
  });

  test("encodes a free-text siteId in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .put((uri) => uri.startsWith(`${INTENT_API_BASE}/site/`))
      .query(true)
      .reply(200, sent.reply);

    await invoke(updateSite, {
      connection,
      siteId: FREE_TEXT,
      siteDetails: {
        configuration: "area",
        values: { name: "San Jose", parentName: "Global" },
      },
    });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/site/${FREE_TEXT_ENCODED}`,
    ]);
  });
});
