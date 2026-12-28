import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { listTicketTypesExamplePayload } from "../../examplePayloads/tickets";
import { BASE } from "../../testHelpers";
import { listTicketTypes } from "./listTicketTypes";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

describe("listTicketTypes", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("gets every ticket type and returns the response data", async () => {
    const scope = nock(BASE)
      .get("/ticket_types")
      .reply(200, listTicketTypesExamplePayload.data);

    const { result } = await invoke(listTicketTypes, { connection });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: listTicketTypesExamplePayload.data });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .get("/ticket_types")
      .reply(401, {
        type: "error.list",
        errors: [{ code: "unauthorized", message: "Access Token Invalid" }],
      });

    await expect(invoke(listTicketTypes, { connection })).rejects.toThrow();
  });
});
