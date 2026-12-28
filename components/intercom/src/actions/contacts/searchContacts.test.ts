import { cleanerFor } from "@prismatic-io/spectral/dist/serverTypes/convertComponent";
import { cleanParams } from "@prismatic-io/spectral/dist/serverTypes/perform";
import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { searchContactsExamplePayload } from "../../examplePayloads/contacts";
import { searchContactsInputs } from "../../inputs";
import { BASE } from "../../testHelpers";
import { searchContacts } from "./searchContacts";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

const asConfigured = (raw: Record<string, unknown>) =>
  cleanParams(
    raw,
    Object.fromEntries(
      Object.entries(searchContactsInputs).map(([key, input]) => [
        key,
        cleanerFor(input),
      ]),
    ),
  ) as Parameters<typeof searchContacts.perform>[1];

const params = asConfigured({
  connection,
  role: "user",
  name: "Joe Bloggs",
  email: "joe@bloggs.com",
  jsonQuery: "",
  startingAfter: "cursor-1",
});

const captureRequest = () => {
  const sent: {
    body: Record<string, unknown>;
    query: Record<string, unknown>;
  } = { body: {}, query: {} };
  const scope = nock(BASE)
    .post("/contacts/search", (body) => {
      sent.body = body;
      return true;
    })
    .query((query) => {
      sent.query = query;
      return true;
    })
    .reply(200, searchContactsExamplePayload.data);
  return { scope, sent };
};

describe("searchContacts", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("builds an AND query and sends the cursor in the body", async () => {
    const { scope, sent } = captureRequest();

    const { result } = await invoke(searchContacts, params);

    expect(scope.isDone()).toBe(true);
    expect(sent.body).toEqual({
      query: {
        operator: "AND",
        value: [
          { field: "role", operator: "=", value: "user" },
          { field: "name", operator: "=", value: "Joe Bloggs" },
          { field: "email", operator: "=", value: "joe@bloggs.com" },
        ],
      },
      pagination: { starting_after: "cursor-1" },
    });
    expect(sent.query).toEqual({});
    expect(result).toEqual({ data: searchContactsExamplePayload.data });
  });

  test("sends no pagination and no blank criterion when the inputs are blank", async () => {
    const { scope, sent } = captureRequest();

    await invoke(
      searchContacts,
      asConfigured({
        connection,
        role: "",
        name: "",
        email: "",
        jsonQuery: "",
        startingAfter: "",
      }),
    );

    expect(scope.isDone()).toBe(true);
    expect(sent.body).toEqual({ query: { operator: "AND", value: [] } });
    expect(sent.body).not.toHaveProperty("pagination");
    expect(sent.query).toEqual({});
  });

  test("sends the JSON Query in place of the built query", async () => {
    const { scope, sent } = captureRequest();
    const jsonQuery = { field: "external_id", operator: "=", value: "70" };

    await invoke(searchContacts, { ...params, jsonQuery });

    expect(scope.isDone()).toBe(true);
    expect(sent.body).toEqual({
      query: jsonQuery,
      pagination: { starting_after: "cursor-1" },
    });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .post("/contacts/search")
      .reply(400, {
        type: "error.list",
        errors: [{ code: "parameter_invalid", message: "Invalid query" }],
      });

    await expect(invoke(searchContacts, params)).rejects.toThrow();
  });
});
