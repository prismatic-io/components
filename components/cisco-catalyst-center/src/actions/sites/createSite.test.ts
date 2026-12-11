import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { createSiteExamplePayload } from "../../examplePayloads/sites";
import { catalystFixture, recordRequest } from "../../testHelpers";
import { createSite } from "./createSite";

const PATH = `${INTENT_API_BASE}/site`;

const areaValues = { name: "San Jose", parentName: "Global" };

const buildingValues = {
  name: "Building 24",
  parentName: "Global/San Jose",
  address: "275 E Tasman Dr, San Jose, CA 95134",
  latitude: 37.418,
  longitude: -121.9298,
  country: "United States",
};

const floorValues = {
  name: "Floor 3",
  parentName: "Global/San Jose/Building 24",
  rfModel: "Cubes And Walled Offices",
  width: 100,
  length: 200,
  height: 10,
  floorNumber: 3,
};

describe("createSite", () => {
  afterEach(() => nock.cleanAll());

  test("keys an area body on the area configuration", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, { type: "area", site: { area: areaValues } })
      .reply(200, createSiteExamplePayload.data);

    const { result } = await invoke(createSite, {
      connection,
      siteDetails: { configuration: "area", values: areaValues },
    });

    expect(result.data).toEqual(createSiteExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("keys a building body on the building configuration", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, { type: "building", site: { building: buildingValues } })
      .reply(200, createSiteExamplePayload.data);

    const { result } = await invoke(createSite, {
      connection,
      siteDetails: { configuration: "building", values: buildingValues },
    });

    expect(result.data).toEqual(createSiteExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("keys a floor body on the floor configuration", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, { type: "floor", site: { floor: floorValues } })
      .reply(200, createSiteExamplePayload.data);

    const { result } = await invoke(createSite, {
      connection,
      siteDetails: { configuration: "floor", values: floorValues },
    });

    expect(result.data).toEqual(createSiteExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("omits blank optional fields from the nested body", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, {
        type: "building",
        site: {
          building: { name: "Building 24", parentName: "Global/San Jose" },
        },
      })
      .reply(200, createSiteExamplePayload.data);

    const { result } = await invoke(createSite, {
      connection,
      siteDetails: {
        configuration: "building",
        values: {
          name: "Building 24",
          parentName: "Global/San Jose",
          address: undefined,
          latitude: undefined,
          longitude: undefined,
          country: undefined,
        },
      },
    });

    expect(result.data).toEqual(createSiteExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("falls back to an area body for an unrecognized configuration", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, { type: "area", site: { area: areaValues } })
      .reply(200, createSiteExamplePayload.data);

    const { result } = await invoke(createSite, {
      connection,
      siteDetails: {
        configuration: "campus" as "area",
        values: areaValues,
      },
    });

    expect(result.data).toEqual(createSiteExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.post(PATH).reply(400, { message: "parent site not found" });

    await expect(
      invoke(createSite, {
        connection,
        siteDetails: { configuration: "area", values: areaValues },
      }),
    ).rejects.toThrow();
  });
});

describe("createSite request construction", () => {
  afterEach(() => nock.cleanAll());

  test("omits the unset optional floor fields from the body", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope.post(`${INTENT_API_BASE}/site`).query(true).reply(200, sent.reply);

    await invoke(createSite, {
      connection,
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
});
