import {
  createConnection,
  invokeDataSource,
} from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../connections";
import {
  getContactExamplePayload,
  listContactsExamplePayload,
  selectContactExamplePayload,
} from "../examplePayloads/contacts";
import { BASE } from "../testHelpers";
import { selectContact } from "./selectContact";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

const listPage = listContactsExamplePayload.data;

const contact = getContactExamplePayload.data;

describe("selectContact", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("maps every contact across pages to its name and ID", async () => {
    const scope = nock(BASE)
      .get("/contacts")
      .query({ order: "asc", per_page: "50" })
      .reply(200, {
        ...listPage,
        pages: { ...listPage.pages, next: { starting_after: "cursor-1" } },
      })
      .get("/contacts")
      .query({ order: "asc", per_page: "50", starting_after: "cursor-1" })
      .reply(200, { ...listPage, data: [] });

    const { result } = await invokeDataSource(selectContact, { connection });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual(selectContactExamplePayload.result);
  });

  test("labels a contact by email, then by ID, when the name is missing", async () => {
    nock(BASE)
      .get("/contacts")
      .query({ order: "asc", per_page: "50" })
      .reply(200, {
        ...listPage,
        data: [
          { ...contact, id: "c-email", name: null },
          { ...contact, id: "c-id", name: "", email: "" },
        ],
      });

    const { result } = await invokeDataSource(selectContact, { connection });

    expect(result).toEqual([
      { label: "joe@bloggs.com", key: "c-email" },
      { label: "c-id", key: "c-id" },
    ]);
  });

  test("returns an empty list when there are no contacts", async () => {
    nock(BASE)
      .get("/contacts")
      .query({ order: "asc", per_page: "50" })
      .reply(200, { ...listPage, data: [] });

    const { result } = await invokeDataSource(selectContact, { connection });

    expect(result).toEqual([]);
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .get("/contacts")
      .query(true)
      .reply(401, {
        type: "error.list",
        errors: [{ code: "unauthorized", message: "Access Token Invalid" }],
      });

    await expect(
      invokeDataSource(selectContact, { connection }),
    ).rejects.toThrow();
  });
});
