import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { detachTagExamplePayload } from "../../examplePayloads/contacts";
import { BASE } from "../../testHelpers";
import { detachTag } from "./detachTag";

const params = {
  connection: createConnection(accessTokenAuth, { accessToken: "test-token" }),
  id: "667d60a98a68186f43bafdb9",
  tagId: "97",
};

describe("detachTag", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("detaches the tag from the contact and returns the response data", async () => {
    const scope = nock(BASE)
      .delete("/contacts/667d60a98a68186f43bafdb9/tags/97")
      .reply(200, detachTagExamplePayload.data);

    const { result } = await invoke(detachTag, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: detachTagExamplePayload.data });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .delete("/contacts/667d60a98a68186f43bafdb9/tags/97")
      .reply(404, {
        type: "error.list",
        errors: [{ code: "not_found", message: "Resource Not Found" }],
      });

    await expect(invoke(detachTag, params)).rejects.toThrow();
  });

  test("encodes the ID in the path", async () => {
    const scope = nock(BASE)
      .delete((uri) => uri.startsWith("/contacts/O'Brien%20%231%3F"))
      .reply(200, detachTagExamplePayload.data);

    await invoke(detachTag, { ...params, id: "O'Brien #1?" });

    expect(scope.isDone()).toBe(true);
  });
});
