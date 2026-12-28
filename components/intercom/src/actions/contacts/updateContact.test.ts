import { cleanerFor } from "@prismatic-io/spectral/dist/serverTypes/convertComponent";
import { cleanParams } from "@prismatic-io/spectral/dist/serverTypes/perform";
import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { updateContactExamplePayload } from "../../examplePayloads/contacts";
import { updateContactInputs } from "../../inputs";
import { BASE } from "../../testHelpers";
import { updateContact } from "./updateContact";

const CONTACT_ID = "667d60a98a68186f43bafdb9";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

const params = {
  connection,
  id: CONTACT_ID,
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
      Object.entries(updateContactInputs).map(([key, input]) => [
        key,
        cleanerFor(input),
      ]),
    ),
  ) as Parameters<typeof updateContact.perform>[1];

const captureBody = (path: string) => {
  const sent: { body: Record<string, unknown> } = { body: {} };
  const scope = nock(BASE)
    .put(path, (body) => {
      sent.body = body;
      return true;
    })
    .reply(200, updateContactExamplePayload.data);
  return { scope, sent };
};

describe("updateContact", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("puts the contact with Additional Fields flattened into the body", async () => {
    const { scope, sent } = captureBody(`/contacts/${CONTACT_ID}`);

    const { result } = await invoke(updateContact, params);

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
    expect(sent.body).not.toHaveProperty("id");
    expect(sent.body).not.toHaveProperty("additionalFields");
    expect(result).toEqual({ data: updateContactExamplePayload.data });
  });

  test("puts only the set fields when Additional Fields is not set", async () => {
    const { scope, sent } = captureBody(`/contacts/${CONTACT_ID}`);

    await invoke(
      updateContact,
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
    const { scope, sent } = captureBody(`/contacts/${CONTACT_ID}`);

    await invoke(
      updateContact,
      asConfigured({
        connection,
        id: CONTACT_ID,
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

  test("sends Unsubscribed From Emails when it is set to false", async () => {
    const { scope, sent } = captureBody(`/contacts/${CONTACT_ID}`);

    await invoke(
      updateContact,
      asConfigured({
        ...params,
        additionalFields: { unsubscribed_from_emails: "false" },
      }),
    );

    expect(scope.isDone()).toBe(true);
    expect(sent.body.unsubscribed_from_emails).toBe(false);
  });

  test("encodes the ID in the path", async () => {
    const { scope } = captureBody("/contacts/O'Brien%20%231%3F");

    await invoke(updateContact, { ...params, id: "O'Brien #1?" });

    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .put(`/contacts/${CONTACT_ID}`)
      .reply(404, {
        type: "error.list",
        errors: [{ code: "not_found", message: "User Not Found" }],
      });

    await expect(invoke(updateContact, params)).rejects.toThrow();
  });
});
