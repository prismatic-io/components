import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { API_VERSION_HEADER } from "../../constants";
import { createTicketExamplePayload } from "../../examplePayloads/tickets";
import { BASE } from "../../testHelpers";
import { createTicket } from "./createTicket";

const ticketAttributes = {
  _default_title_: "example",
  _default_description_: "there is a problem",
};

const connectionWith = (apiVersion: string) =>
  createConnection(accessTokenAuth, { accessToken: "test-token", apiVersion });

const params = (apiVersion: string) => ({
  connection: connectionWith(apiVersion),
  ticketTypeId: "147",
  contactId: "6657af026abd0167d9419def",
  companyId: "6657af026abd0167d9419dee",
  ticketAttributes,
});

describe("createTicket", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("posts ticket_attributes in snake_case and returns the response data", async () => {
    let body: Record<string, unknown> = {};
    const scope = nock(BASE)
      .post("/tickets", (sent) => {
        body = sent;
        return true;
      })
      .reply(200, createTicketExamplePayload.data);

    const { result } = await invoke(createTicket, params(""));

    expect(scope.isDone()).toBe(true);
    expect(body).toEqual({
      ticket_type_id: "147",
      contacts: [{ id: "6657af026abd0167d9419def" }],
      company_id: "6657af026abd0167d9419dee",
      ticket_attributes: ticketAttributes,
    });
    expect(body).not.toHaveProperty("ticketAttributes");
    expect(result).toEqual({ data: createTicketExamplePayload.data });
  });

  test("omits the optional company and attributes when they are not set", async () => {
    let body: Record<string, unknown> = {};
    const scope = nock(BASE)
      .post("/tickets", (sent) => {
        body = sent;
        return true;
      })
      .reply(200, createTicketExamplePayload.data);

    await invoke(createTicket, {
      ...params(""),
      companyId: undefined,
      ticketAttributes: undefined,
    });

    expect(scope.isDone()).toBe(true);
    expect(body).toEqual({
      ticket_type_id: "147",
      contacts: [{ id: "6657af026abd0167d9419def" }],
    });
  });

  test("sends the Intercom-Version header when the connection sets an API version", async () => {
    const scope = nock(BASE, {
      reqheaders: {
        [API_VERSION_HEADER]: "2.15",
        Authorization: "Bearer test-token",
      },
    })
      .post("/tickets")
      .reply(200, createTicketExamplePayload.data);

    await invoke(createTicket, params("2.15"));

    expect(scope.isDone()).toBe(true);
  });

  test("sends no Intercom-Version header when the API version is blank", async () => {
    const scope = nock(BASE, { badheaders: [API_VERSION_HEADER] })
      .post("/tickets")
      .reply(200, createTicketExamplePayload.data);

    await invoke(createTicket, params(""));

    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .post("/tickets")
      .reply(400, {
        type: "error.list",
        errors: [{ code: "parameter_invalid", message: "Invalid ticket" }],
      });

    await expect(invoke(createTicket, params(""))).rejects.toThrow();
  });
});
