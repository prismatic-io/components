import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { attachTagExamplePayload } from "../../examplePayloads/contacts";
import { BASE } from "../../testHelpers";
import { attachTag } from "./attachTag";

const params = {
  connection: createConnection(accessTokenAuth, { accessToken: "test-token" }),
  id: "667d60a98a68186f43bafdb9",
  tagId: "94",
};

describe("attachTag", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("attaches the tag to the contact and returns the response data", async () => {
    let body: Record<string, unknown> = {};
    const scope = nock(BASE)
      .post("/contacts/667d60a98a68186f43bafdb9/tags", (sent) => {
        body = sent;
        return true;
      })
      .reply(200, attachTagExamplePayload.data);

    const { result } = await invoke(attachTag, params);

    expect(scope.isDone()).toBe(true);
    expect(body).toEqual({ id: params.tagId });
    expect(result).toEqual({ data: attachTagExamplePayload.data });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .post("/contacts/667d60a98a68186f43bafdb9/tags")
      .reply(404, {
        type: "error.list",
        errors: [{ code: "not_found", message: "Resource Not Found" }],
      });

    await expect(invoke(attachTag, params)).rejects.toThrow();
  });

  test("encodes the ID in the path", async () => {
    const scope = nock(BASE)
      .post((uri) => uri.startsWith("/contacts/O'Brien%20%231%3F"))
      .reply(200, attachTagExamplePayload.data);

    await invoke(attachTag, { ...params, id: "O'Brien #1?" });

    expect(scope.isDone()).toBe(true);
  });
});
