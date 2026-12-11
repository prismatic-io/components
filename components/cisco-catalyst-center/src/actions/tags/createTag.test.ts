import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { createTagExamplePayload } from "../../examplePayloads/tags";
import { catalystFixture, recordRequest } from "../../testHelpers";
import { createTag } from "./createTag";

const TAG_NAME = "Campus Access Switches";
const TAG_DESCRIPTION = "Access layer switches in the San Jose campus";
const PATH = `${INTENT_API_BASE}/tag`;

const inputs = { name: TAG_NAME, description: TAG_DESCRIPTION };

describe("createTag", () => {
  afterEach(() => nock.cleanAll());

  test("posts the name and description", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, { name: TAG_NAME, description: TAG_DESCRIPTION })
      .reply(200, createTagExamplePayload.data);

    const { result } = await invoke(createTag, { connection, ...inputs });

    expect(result.data).toEqual(createTagExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.post(PATH).reply(409, { message: "tag already exists" });

    await expect(
      invoke(createTag, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("createTag request construction", () => {
  afterEach(() => nock.cleanAll());

  test("omits the description from the body when it is not set", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope.post(`${INTENT_API_BASE}/tag`).query(true).reply(200, sent.reply);

    await invoke(createTag, {
      connection,
      name: "Edge routers",
      description: undefined,
    });

    expect(sent.requests).toHaveLength(1);
    expect(sent.requests[0].body).toEqual({ name: "Edge routers" });
  });
});
