import {
  createConnection,
  invokeDataSource,
} from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../connections";
import { getTicketExamplePayload } from "../examplePayloads/tickets";
import { BASE } from "../testHelpers";
import { selectTicket } from "./selectTicket";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

const ticket = getTicketExamplePayload.data;

const OPEN_TICKETS_QUERY = { field: "open", operator: "=", value: true };

const searchPage = (
  tickets: Record<string, unknown>[],
  next: { starting_after: string } | null,
) => ({
  type: "ticket.list",
  tickets,
  total_count: tickets.length,
  pages: {
    type: "pages",
    page: 1,
    per_page: 50,
    total_pages: 1,
    next,
  },
});

describe("selectTicket", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("searches open tickets across pages and maps each to its title and ID", async () => {
    const untitled = {
      ...ticket,
      id: "778",
      ticket_id: "40",
      ticket_attributes: { ...ticket.ticket_attributes, _default_title_: "" },
    };
    const scope = nock(BASE)
      .post("/tickets/search", {
        query: OPEN_TICKETS_QUERY,
        pagination: { per_page: 50 },
      })
      .reply(200, searchPage([ticket], { starting_after: "cursor-1" }))
      .post("/tickets/search", {
        query: OPEN_TICKETS_QUERY,
        pagination: { per_page: 50, starting_after: "cursor-1" },
      })
      .reply(200, searchPage([untitled], null));

    const { result } = await invokeDataSource(selectTicket, { connection });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      { label: "attribute_value", key: "777" },
      { label: "Ticket 40", key: "778" },
    ]);
  });

  test("returns an empty list when there are no open tickets", async () => {
    nock(BASE).post("/tickets/search").reply(200, searchPage([], null));

    const { result } = await invokeDataSource(selectTicket, { connection });

    expect(result).toEqual([]);
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .post("/tickets/search")
      .reply(401, {
        type: "error.list",
        errors: [{ code: "unauthorized", message: "Access Token Invalid" }],
      });

    await expect(
      invokeDataSource(selectTicket, { connection }),
    ).rejects.toThrow();
  });
});
