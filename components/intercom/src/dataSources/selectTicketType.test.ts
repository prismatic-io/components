import {
  createConnection,
  invokeDataSource,
} from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../connections";
import {
  listTicketTypesExamplePayload,
  selectTicketTypeExamplePayload,
} from "../examplePayloads/tickets";
import { BASE } from "../testHelpers";
import { selectTicketType } from "./selectTicketType";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

describe("selectTicketType", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("maps every ticket type to its name and ID", async () => {
    const scope = nock(BASE)
      .get("/ticket_types")
      .reply(200, listTicketTypesExamplePayload.data);

    const { result } = await invokeDataSource(selectTicketType, { connection });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual(
      listTicketTypesExamplePayload.data.data.map(({ id, name }) => ({
        label: name,
        key: id,
      })),
    );
    expect(result).toEqual(
      expect.arrayContaining(selectTicketTypeExamplePayload.result),
    );
  });

  test("returns an empty list when there are no ticket types", async () => {
    nock(BASE)
      .get("/ticket_types")
      .reply(200, { ...listTicketTypesExamplePayload.data, data: [] });

    const { result } = await invokeDataSource(selectTicketType, { connection });

    expect(result).toEqual([]);
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .get("/ticket_types")
      .reply(401, {
        type: "error.list",
        errors: [{ code: "unauthorized", message: "Access Token Invalid" }],
      });

    await expect(
      invokeDataSource(selectTicketType, { connection }),
    ).rejects.toThrow();
  });
});
