import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getTagMembersExamplePayload } from "../../examplePayloads/tags";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  queryOf,
  recordRequest,
} from "../../testHelpers";
import { getTagMembers } from "./getTagMembers";

const TAG_ID = "f6a7b8c9-d0e1-4234-8f5a-6b7c8d9e0f1a";
const PATH = `${INTENT_API_BASE}/tag/${TAG_ID}/member`;

const inputs = {
  tagId: TAG_ID,
  memberType: "networkdevice",
  fetchAll: false,
  pagination: { offset: 1, limit: 2 },
};

describe("getTagMembers", () => {
  afterEach(() => nock.cleanAll());

  test("sends the member type with the pagination window", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({ memberType: "networkdevice", offset: "1", limit: "2" })
      .reply(200, getTagMembersExamplePayload.data);

    const { result } = await invoke(getTagMembers, { connection, ...inputs });

    expect(result.data).toEqual(getTagMembersExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(true).reply(404, { message: "tag not found" });

    await expect(
      invoke(getTagMembers, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("getTagMembers request construction", () => {
  afterEach(() => nock.cleanAll());

  test("sends only the member type and the page window when nothing optional is set", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({ response: [] });
    scope
      .get(`${INTENT_API_BASE}/tag/1f4b5c6d/member`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(getTagMembers, {
      connection,
      tagId: "1f4b5c6d",
      memberType: "NETWORKDEVICE",
      fetchAll: false,
      pagination: { offset: undefined, limit: undefined },
    });

    expect(sent.requests).toHaveLength(1);
    expect(queryOf(sent.requests[0].uri)).toEqual({
      memberType: "NETWORKDEVICE",
      offset: "1",
      limit: "500",
    });
  });

  test("encodes a free-text tagId in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({ response: [] });
    scope
      .get((uri) => uri.startsWith(`${INTENT_API_BASE}/tag/`))
      .query(true)
      .reply(200, sent.reply);

    await invoke(getTagMembers, {
      connection,
      tagId: FREE_TEXT,
      memberType: "NETWORKDEVICE",
      fetchAll: false,
      pagination: { offset: undefined, limit: undefined },
    });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/tag/${FREE_TEXT_ENCODED}/member`,
    ]);
  });
});
