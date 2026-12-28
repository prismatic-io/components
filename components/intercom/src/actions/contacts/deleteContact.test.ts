import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { deleteContactExamplePayload } from "../../examplePayloads/contacts";
import { BASE } from "../../testHelpers";
import { deleteContact } from "./deleteContact";

const params = {
  connection: createConnection(accessTokenAuth, { accessToken: "test-token" }),
  id: "667d60a98a68186f43bafdb9",
};

describe("deleteContact", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("deletes the contact by ID and returns the response data", async () => {
    const scope = nock(BASE)
      .delete("/contacts/667d60a98a68186f43bafdb9")
      .reply(200, deleteContactExamplePayload.data);

    const { result } = await invoke(deleteContact, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: deleteContactExamplePayload.data });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .delete("/contacts/667d60a98a68186f43bafdb9")
      .reply(404, {
        type: "error.list",
        errors: [{ code: "not_found", message: "Resource Not Found" }],
      });

    await expect(invoke(deleteContact, params)).rejects.toThrow();
  });

  test("encodes the ID in the path", async () => {
    const scope = nock(BASE)
      .delete((uri) => uri.startsWith("/contacts/O'Brien%20%231%3F"))
      .reply(200, deleteContactExamplePayload.data);

    await invoke(deleteContact, { ...params, id: "O'Brien #1?" });

    expect(scope.isDone()).toBe(true);
  });
});
