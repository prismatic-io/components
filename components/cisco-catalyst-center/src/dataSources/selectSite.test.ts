import { invokeDataSource } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { DEFAULT_PAGE_SIZE, INTENT_API_BASE } from "../constants";
import { listSitesExamplePayload } from "../examplePayloads/sites";
import { catalystFixture } from "../testHelpers";
import { selectSite } from "./selectSite";

const PATH = `${INTENT_API_BASE}/site`;
const FULL_PAGE = { offset: "1", limit: `${DEFAULT_PAGE_SIZE}` };

describe("selectSite", () => {
  afterEach(() => nock.cleanAll());

  test("labels each site with its full hierarchy path", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(FULL_PAGE).reply(200, listSitesExamplePayload.data);

    const { result } = await invokeDataSource(selectSite, { connection });

    expect(result).toEqual([
      {
        key: "a1b2c3d4-e5f6-4708-9a0b-1c2d3e4f5a6b",
        label: "Global/San Jose/Building 24",
      },
    ]);
    for (const element of result) {
      expect(element).toHaveProperty("key");
      expect(element).toHaveProperty("label");
    }
    expect(scope.isDone()).toBe(true);
  });

  test("falls back to the short name and then the UUID", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query(FULL_PAGE)
      .reply(200, {
        response: [{ id: "site-1", name: "Floor 1" }, { id: "site-2" }],
      });

    const { result } = await invokeDataSource(selectSite, { connection });

    expect(result).toEqual([
      { key: "site-1", label: "Floor 1" },
      { key: "site-2", label: "site-2" },
    ]);
  });

  test("returns an empty list when the hierarchy is empty", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(FULL_PAGE).reply(200, { response: [] });

    const { result } = await invokeDataSource(selectSite, { connection });

    expect(result).toEqual([]);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(true).reply(500, { message: "internal error" });

    await expect(
      invokeDataSource(selectSite, { connection }),
    ).rejects.toThrow();
  });
});
