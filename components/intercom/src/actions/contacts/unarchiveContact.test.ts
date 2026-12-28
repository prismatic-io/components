import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { unarchiveContactExamplePayload } from "../../examplePayloads/contacts";
import { BASE } from "../../testHelpers";
import { unarchiveContact } from "./unarchiveContact";

const params = {
  connection: createConnection(accessTokenAuth, { accessToken: "test-token" }),
  id: "667d60a98a68186f43bafdb9",
};

describe("unarchiveContact", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("unarchives the contact by ID and returns the response data", async () => {
    const scope = nock(BASE)
      .post("/contacts/667d60a98a68186f43bafdb9/unarchive")
      .reply(200, unarchiveContactExamplePayload.data);

    const { result } = await invoke(unarchiveContact, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: unarchiveContactExamplePayload.data });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .post("/contacts/667d60a98a68186f43bafdb9/unarchive")
      .reply(404, {
        type: "error.list",
        errors: [{ code: "not_found", message: "Resource Not Found" }],
      });

    await expect(invoke(unarchiveContact, params)).rejects.toThrow();
  });

  test("encodes the ID in the path", async () => {
    const scope = nock(BASE)
      .post((uri) => uri.startsWith("/contacts/O'Brien%20%231%3F"))
      .reply(200, unarchiveContactExamplePayload.data);

    await invoke(unarchiveContact, { ...params, id: "O'Brien #1?" });

    expect(scope.isDone()).toBe(true);
  });
});
