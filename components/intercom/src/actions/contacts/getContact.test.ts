import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { getContactExamplePayload } from "../../examplePayloads/contacts";
import { BASE } from "../../testHelpers";
import { getContact } from "./getContact";

const params = {
  connection: createConnection(accessTokenAuth, { accessToken: "test-token" }),
  id: "667d60a98a68186f43bafdb9",
};

describe("getContact", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("gets the contact by ID and returns the response data", async () => {
    const scope = nock(BASE)
      .get("/contacts/667d60a98a68186f43bafdb9")
      .reply(200, getContactExamplePayload.data);

    const { result } = await invoke(getContact, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: getContactExamplePayload.data });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .get("/contacts/667d60a98a68186f43bafdb9")
      .reply(404, {
        type: "error.list",
        errors: [{ code: "not_found", message: "Resource Not Found" }],
      });

    await expect(invoke(getContact, params)).rejects.toThrow();
  });

  test("encodes the ID in the path", async () => {
    const scope = nock(BASE)
      .get((uri) => uri.startsWith("/contacts/O'Brien%20%231%3F"))
      .reply(200, getContactExamplePayload.data);

    await invoke(getContact, { ...params, id: "O'Brien #1?" });

    expect(scope.isDone()).toBe(true);
  });
});
