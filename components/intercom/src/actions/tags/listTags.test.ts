import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { listTagsExamplePayload } from "../../examplePayloads/tags";
import { BASE } from "../../testHelpers";
import { listTags } from "./listTags";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

describe("listTags", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("gets every tag and returns the response data", async () => {
    const scope = nock(BASE)
      .get("/tags")
      .reply(200, listTagsExamplePayload.data);

    const { result } = await invoke(listTags, { connection });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: listTagsExamplePayload.data });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .get("/tags")
      .reply(401, {
        type: "error.list",
        errors: [{ code: "unauthorized", message: "Access Token Invalid" }],
      });

    await expect(invoke(listTags, { connection })).rejects.toThrow();
  });
});
