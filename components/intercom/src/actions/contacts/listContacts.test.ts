import { cleanerFor } from "@prismatic-io/spectral/dist/serverTypes/convertComponent";
import { cleanParams } from "@prismatic-io/spectral/dist/serverTypes/perform";
import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { listContactsExamplePayload } from "../../examplePayloads/contacts";
import { listContactsInputs } from "../../inputs";
import { BASE } from "../../testHelpers";
import { listContacts } from "./listContacts";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

const params = {
  connection,
  fetchAll: false,
  pagination: { page: "2", perPage: "15", startingAfter: "cursor-0" },
  order: "asc",
};

const listPage = listContactsExamplePayload.data;

const firstPage = {
  ...listPage,
  pages: { ...listPage.pages, next: { starting_after: "cursor-1" } },
};

const asConfigured = (raw: Record<string, unknown>) =>
  cleanParams(
    raw,
    Object.fromEntries(
      Object.entries(listContactsInputs).map(([key, input]) => [
        key,
        cleanerFor(input),
      ]),
    ),
  ) as Parameters<typeof listContacts.perform>[1];

const captureQuery = () => {
  const sent: { query: Record<string, unknown> } = { query: {} };
  const scope = nock(BASE)
    .get("/contacts")
    .query((query) => {
      sent.query = query;
      return true;
    })
    .reply(200, listPage);
  return { scope, sent };
};

describe("listContacts", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("sends Order and Pagination as flat query parameters", async () => {
    const { scope, sent } = captureQuery();

    const { result } = await invoke(listContacts, params);

    expect(scope.isDone()).toBe(true);
    expect(sent.query).toEqual({
      order: "asc",
      page: "2",
      per_page: "15",
      starting_after: "cursor-0",
    });
    expect(result).toEqual({ data: listPage });
  });

  test("sends no blank Order or pagination field", async () => {
    const { scope, sent } = captureQuery();

    await invoke(
      listContacts,
      asConfigured({
        connection,
        fetchAll: false,
        pagination: { page: "", perPage: "", startingAfter: "" },
        order: "",
      }),
    );

    expect(scope.isDone()).toBe(true);
    expect(sent.query).toEqual({});
  });

  test("sends no pagination field when Pagination is not set", async () => {
    const { scope, sent } = captureQuery();

    await invoke(
      listContacts,
      asConfigured({ ...params, pagination: undefined }),
    );

    expect(scope.isDone()).toBe(true);
    expect(sent.query).toEqual({ order: "asc" });
  });

  test("Fetch All follows the starting_after cursor 50 records at a time and keeps Order", async () => {
    const scope = nock(BASE)
      .get("/contacts")
      .query({ order: "asc", per_page: "50" })
      .reply(200, firstPage)
      .get("/contacts")
      .query({ order: "asc", per_page: "50", starting_after: "cursor-1" })
      .reply(200, listPage);

    const { result } = await invoke(listContacts, {
      ...params,
      fetchAll: true,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({
      data: {
        data: [...firstPage.data, ...listPage.data],
        pages: listPage.pages,
      },
    });
  });

  test("Fetch All stops when the response has no pages object", async () => {
    const scope = nock(BASE)
      .get("/contacts")
      .query({ order: "asc", per_page: "50" })
      .reply(200, { ...listPage, pages: null });

    const { result } = await invoke(listContacts, {
      ...params,
      fetchAll: true,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: { data: listPage.data, pages: null } });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .get("/contacts")
      .query(true)
      .reply(401, {
        type: "error.list",
        errors: [{ code: "unauthorized", message: "Access Token Invalid" }],
      });

    await expect(invoke(listContacts, params)).rejects.toThrow();
  });
});
