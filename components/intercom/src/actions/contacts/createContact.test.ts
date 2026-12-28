import { cleanerFor } from "@prismatic-io/spectral/dist/serverTypes/convertComponent";
import { cleanParams } from "@prismatic-io/spectral/dist/serverTypes/perform";
import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { createContactExamplePayload } from "../../examplePayloads/contacts";
import { createContactInputs } from "../../inputs";
import { BASE } from "../../testHelpers";
import { createContact } from "./createContact";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

const params = {
  connection,
  role: "user",
  email: "joe@bloggs.com",
  external_id: "70",
  phone: "+15550100",
  name: "Joe Bloggs",
  additionalFields: {
    avatar: "https://example.org/avatar.png",
    signed_up_at: "1719492777",
    last_seen_at: "1719492800",
    unsubscribed_from_emails: true,
  },
};

const asConfigured = (raw: Record<string, unknown>) =>
  cleanParams(
    raw,
    Object.fromEntries(
      Object.entries(createContactInputs).map(([key, input]) => [
        key,
        cleanerFor(input),
      ]),
    ),
  ) as Parameters<typeof createContact.perform>[1];

const captureBody = () => {
  const sent: { body: Record<string, unknown> } = { body: {} };
  const scope = nock(BASE)
    .post("/contacts", (body) => {
      sent.body = body;
      return true;
    })
    .reply(200, createContactExamplePayload.data);
  return { scope, sent };
};

describe("createContact", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("posts the contact with Additional Fields flattened into the body", async () => {
    const { scope, sent } = captureBody();

    const { result } = await invoke(createContact, params);

    expect(scope.isDone()).toBe(true);
    expect(sent.body).toEqual({
      role: "user",
      email: "joe@bloggs.com",
      external_id: "70",
      phone: "+15550100",
      name: "Joe Bloggs",
      avatar: "https://example.org/avatar.png",
      signed_up_at: "1719492777",
      last_seen_at: "1719492800",
      unsubscribed_from_emails: true,
    });
    expect(sent.body).not.toHaveProperty("additionalFields");
    expect(result).toEqual({ data: createContactExamplePayload.data });
  });

  test("posts only the set fields when Additional Fields is not set", async () => {
    const { scope, sent } = captureBody();

    await invoke(
      createContact,
      asConfigured({ ...params, additionalFields: undefined }),
    );

    expect(scope.isDone()).toBe(true);
    expect(sent.body).toEqual({
      role: "user",
      email: "joe@bloggs.com",
      external_id: "70",
      phone: "+15550100",
      name: "Joe Bloggs",
    });
  });

  test("sends no blank optional field", async () => {
    const { scope, sent } = captureBody();

    await invoke(
      createContact,
      asConfigured({
        connection,
        role: "user",
        email: "joe@bloggs.com",
        external_id: "",
        phone: "",
        name: "",
        additionalFields: {
          avatar: "",
          signed_up_at: "",
          last_seen_at: "",
          unsubscribed_from_emails: "",
        },
      }),
    );

    expect(scope.isDone()).toBe(true);
    expect(sent.body).toEqual({ role: "user", email: "joe@bloggs.com" });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .post("/contacts")
      .reply(409, {
        type: "error.list",
        errors: [
          {
            code: "conflict",
            message: "A contact matching those details already exists",
          },
        ],
      });

    await expect(invoke(createContact, params)).rejects.toThrow();
  });
});
