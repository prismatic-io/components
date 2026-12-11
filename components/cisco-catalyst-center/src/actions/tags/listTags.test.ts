import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { listTagsExamplePayload } from "../../examplePayloads/tags";
import { catalystFixture, queryOf, recordRequest } from "../../testHelpers";
import { listTags } from "./listTags";

const TAG_NAME = "Campus Access Switches";
const PATH = `${INTENT_API_BASE}/tag`;

const inputs = {
  fetchAll: false,
  pagination: { offset: 1, limit: 2 },
  name: TAG_NAME,
  sortBy: "name",
  order: "asc",
};

describe("listTags", () => {
  afterEach(() => nock.cleanAll());

  test("sends the name filter and sort alongside the pagination window", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({
        name: TAG_NAME,
        sortBy: "name",
        order: "asc",
        offset: "1",
        limit: "2",
      })
      .reply(200, listTagsExamplePayload.data);

    const { result } = await invoke(listTags, { connection, ...inputs });

    expect(result.data).toEqual(listTagsExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(true).reply(500, { message: "internal error" });

    await expect(invoke(listTags, { connection, ...inputs })).rejects.toThrow();
  });
});

describe("listTags request construction", () => {
  afterEach(() => nock.cleanAll());

  test("sends only the page window when no filter or sort is set", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({ response: [] });
    scope.get(`${INTENT_API_BASE}/tag`).query(true).reply(200, sent.reply);

    await invoke(listTags, {
      connection,
      fetchAll: false,
      pagination: { offset: undefined, limit: undefined },
      name: undefined,
      sortBy: undefined,
      order: undefined,
    });

    expect(sent.requests).toHaveLength(1);
    expect(queryOf(sent.requests[0].uri)).toEqual({
      offset: "1",
      limit: "500",
    });
  });
});
