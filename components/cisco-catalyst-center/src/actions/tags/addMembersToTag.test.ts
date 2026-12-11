import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE, TagMemberType } from "../../constants";
import { addMembersToTagExamplePayload } from "../../examplePayloads/tags";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { addMembersToTag } from "./addMembersToTag";

const TAG_ID = "f6a7b8c9-d0e1-4234-8f5a-6b7c8d9e0f1a";
const PATH = `${INTENT_API_BASE}/tag/${TAG_ID}/member`;
const MEMBER_IDS = [
  "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
  "2a5c6d7e-8f90-4b1c-8d2e-3f4a5b6c7d8e",
];

describe("addMembersToTag", () => {
  afterEach(() => nock.cleanAll());

  test("keys the member list on the network device member type", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, { networkdevice: MEMBER_IDS })
      .reply(200, addMembersToTagExamplePayload.data);

    const { result } = await invoke(addMembersToTag, {
      connection,
      tagId: TAG_ID,
      memberType: TagMemberType.NetworkDevice,
      memberIds: MEMBER_IDS,
    });

    expect(result.data).toEqual(addMembersToTagExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("keys the member list on the interface member type", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, { interface: MEMBER_IDS })
      .reply(200, addMembersToTagExamplePayload.data);

    const { result } = await invoke(addMembersToTag, {
      connection,
      tagId: TAG_ID,
      memberType: TagMemberType.Interface,
      memberIds: MEMBER_IDS,
    });

    expect(result.data).toEqual(addMembersToTagExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("uses the member type verbatim as the body key", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, { somethingelse: MEMBER_IDS })
      .reply(200, addMembersToTagExamplePayload.data);

    const { result } = await invoke(addMembersToTag, {
      connection,
      tagId: TAG_ID,
      memberType: "somethingelse",
      memberIds: MEMBER_IDS,
    });

    expect(result.data).toEqual(addMembersToTagExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.post(PATH).reply(400, { message: "member type mismatch" });

    await expect(
      invoke(addMembersToTag, {
        connection,
        tagId: TAG_ID,
        memberType: TagMemberType.NetworkDevice,
        memberIds: MEMBER_IDS,
      }),
    ).rejects.toThrow();
  });
});

describe("addMembersToTag request construction", () => {
  afterEach(() => nock.cleanAll());

  test("encodes a free-text tagId in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .post((uri) => uri.startsWith(`${INTENT_API_BASE}/tag/`))
      .query(true)
      .reply(200, sent.reply);

    await invoke(addMembersToTag, {
      connection,
      tagId: FREE_TEXT,
      memberType: "networkdevice",
      memberIds: ["1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d"],
    });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/tag/${FREE_TEXT_ENCODED}/member`,
    ]);
  });
});

describe("addMembersToTag empty list", () => {
  afterEach(() => nock.cleanAll());

  test.each([
    [[]],
    [undefined],
  ])("refuses Member IDs of %j before contacting the appliance", async (empty) => {
    const { connection, scope } = catalystFixture();

    await expect(
      invoke(addMembersToTag, {
        connection,
        tagId: TAG_ID,
        memberType: TagMemberType.NetworkDevice,
        memberIds: empty as never,
      }),
    ).rejects.toThrow("Member IDs must contain at least one value.");

    expect(scope.isDone()).toBe(false);
  });
});
