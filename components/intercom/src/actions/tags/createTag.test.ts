import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { createTagExamplePayload } from "../../examplePayloads/tags";
import { BASE } from "../../testHelpers";
import { createTag } from "./createTag";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

describe("createTag", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("posts the tag name and returns the response data", async () => {
    let body: Record<string, unknown> = {};
    const scope = nock(BASE)
      .post("/tags", (sent) => {
        body = sent;
        return true;
      })
      .reply(200, createTagExamplePayload.data);

    const { result } = await invoke(createTag, {
      connection,
      name: "independent",
    });

    expect(scope.isDone()).toBe(true);
    expect(body).toEqual({ name: "independent" });
    expect(result).toEqual({ data: createTagExamplePayload.data });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .post("/tags")
      .reply(401, {
        type: "error.list",
        errors: [{ code: "unauthorized", message: "Access Token Invalid" }],
      });

    await expect(
      invoke(createTag, { connection, name: "independent" }),
    ).rejects.toThrow();
  });
});
