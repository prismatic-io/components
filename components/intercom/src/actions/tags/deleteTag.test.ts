import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { deleteTagExamplePayload } from "../../examplePayloads/tags";
import { BASE } from "../../testHelpers";
import { deleteTag } from "./deleteTag";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

describe("deleteTag", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("deletes the tag by ID and returns the raw response body", async () => {
    const scope = nock(BASE)
      .delete("/tags/17513")
      .reply(200, deleteTagExamplePayload.data);

    const { result } = await invoke(deleteTag, { connection, id: "17513" });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: deleteTagExamplePayload.data });
  });

  test("returns an empty body as-is when the API sends no content", async () => {
    const scope = nock(BASE).delete("/tags/17513").reply(200);

    const { result } = await invoke(deleteTag, { connection, id: "17513" });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: "" });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .delete("/tags/17513")
      .reply(401, {
        type: "error.list",
        errors: [{ code: "unauthorized", message: "Access Token Invalid" }],
      });

    await expect(
      invoke(deleteTag, { connection, id: "17513" }),
    ).rejects.toThrow();
  });

  test("encodes the ID in the path", async () => {
    const scope = nock(BASE)
      .delete((uri) => uri.startsWith("/tags/O'Brien%20%231%3F"))
      .reply(200, deleteTagExamplePayload.data);

    await invoke(deleteTag, { connection, id: "O'Brien #1?" });

    expect(scope.isDone()).toBe(true);
  });
});
