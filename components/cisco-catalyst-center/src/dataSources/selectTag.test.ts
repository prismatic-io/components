import { invokeDataSource } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { DEFAULT_PAGE_SIZE, INTENT_API_BASE } from "../constants";
import { listTagsExamplePayload } from "../examplePayloads/tags";
import { catalystFixture } from "../testHelpers";
import { selectTag } from "./selectTag";

const PATH = `${INTENT_API_BASE}/tag`;
const FULL_PAGE = { offset: "1", limit: `${DEFAULT_PAGE_SIZE}` };

describe("selectTag", () => {
  afterEach(() => nock.cleanAll());

  test("returns key and label elements for every tag", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(FULL_PAGE).reply(200, listTagsExamplePayload.data);

    const { result } = await invokeDataSource(selectTag, { connection });

    expect(result).toEqual([
      {
        key: "f6a7b8c9-d0e1-4234-8f5a-6b7c8d9e0f1a",
        label: "Campus Access Switches",
      },
    ]);
    for (const element of result) {
      expect(element).toHaveProperty("key");
      expect(element).toHaveProperty("label");
    }
    expect(scope.isDone()).toBe(true);
  });

  test("falls back to the UUID for an unnamed tag", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query(FULL_PAGE)
      .reply(200, { response: [{ id: "tag-1" }] });

    const { result } = await invokeDataSource(selectTag, { connection });

    expect(result).toEqual([{ key: "tag-1", label: "tag-1" }]);
  });

  test("returns an empty list when no tags are defined", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(FULL_PAGE).reply(200, { response: [] });

    const { result } = await invokeDataSource(selectTag, { connection });

    expect(result).toEqual([]);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(true).reply(500, { message: "internal error" });

    await expect(invokeDataSource(selectTag, { connection })).rejects.toThrow();
  });
});
