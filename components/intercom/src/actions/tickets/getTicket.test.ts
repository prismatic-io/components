import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { getTicketExamplePayload } from "../../examplePayloads/tickets";
import { BASE } from "../../testHelpers";
import { getTicket } from "./getTicket";

const params = {
  connection: createConnection(accessTokenAuth, { accessToken: "test-token" }),
  ticketId: "773",
};

describe("getTicket", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("gets the ticket by ID and returns the response data", async () => {
    const scope = nock(BASE)
      .get("/tickets/773")
      .reply(200, getTicketExamplePayload.data);

    const { result } = await invoke(getTicket, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: getTicketExamplePayload.data });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .get("/tickets/773")
      .reply(404, {
        type: "error.list",
        errors: [{ code: "not_found", message: "Resource Not Found" }],
      });

    await expect(invoke(getTicket, params)).rejects.toThrow();
  });

  test("encodes the ID in the path", async () => {
    const scope = nock(BASE)
      .get((uri) => uri.startsWith("/tickets/O'Brien%20%231%3F"))
      .reply(200, getTicketExamplePayload.data);

    await invoke(getTicket, { ...params, ticketId: "O'Brien #1?" });

    expect(scope.isDone()).toBe(true);
  });
});
