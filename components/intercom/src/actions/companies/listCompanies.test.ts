import { cleanerFor } from "@prismatic-io/spectral/dist/serverTypes/convertComponent";
import { cleanParams } from "@prismatic-io/spectral/dist/serverTypes/perform";
import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { accessTokenAuth } from "../../connections";
import { listCompaniesExamplePayload } from "../../examplePayloads/companies";
import { listCompaniesInputs } from "../../inputs";
import { BASE } from "../../testHelpers";
import { listCompanies } from "./listCompanies";

const connection = createConnection(accessTokenAuth, {
  accessToken: "test-token",
});

const params = {
  connection,
  fetchAll: false,
  pagination: { page: "2", perPage: "15", startingAfter: "cursor-0" },
  order: "asc",
  companyName: "Blue Sun",
  companyId: "6",
  tagId: "17513",
  segmentId: "5310d8e8598c9a0b24000005",
};

const listPage = listCompaniesExamplePayload.data;

const firstPage = {
  ...listPage,
  pages: { ...listPage.pages, next: { starting_after: "cursor-1" } },
};

const filters = {
  company_id: "6",
  name: "Blue Sun",
  tag_id: "17513",
  segment_id: "5310d8e8598c9a0b24000005",
  order: "asc",
};

const asConfigured = (raw: Record<string, unknown>) =>
  cleanParams(
    raw,
    Object.fromEntries(
      Object.entries(listCompaniesInputs).map(([key, input]) => [
        key,
        cleanerFor(input),
      ]),
    ),
  ) as Parameters<typeof listCompanies.perform>[1];

const captureQuery = () => {
  const sent: { query: Record<string, unknown> } = { query: {} };
  const scope = nock(BASE)
    .get("/companies")
    .query((query) => {
      sent.query = query;
      return true;
    })
    .reply(200, listPage);
  return { scope, sent };
};

describe("listCompanies", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("sends the filters and Pagination as flat query parameters", async () => {
    const { scope, sent } = captureQuery();

    const { result } = await invoke(listCompanies, params);

    expect(scope.isDone()).toBe(true);
    expect(sent.query).toEqual({
      company_id: "6",
      name: "Blue Sun",
      tag_id: "17513",
      segment_id: "5310d8e8598c9a0b24000005",
      order: "asc",
      page: "2",
      per_page: "15",
      starting_after: "cursor-0",
    });
    expect(result).toEqual({ data: listPage });
  });

  test("sends no blank filter or pagination field", async () => {
    const { scope, sent } = captureQuery();

    await invoke(
      listCompanies,
      asConfigured({
        connection,
        fetchAll: false,
        pagination: { page: "", perPage: "", startingAfter: "" },
        order: "",
        companyName: "",
        companyId: "",
        tagId: "",
        segmentId: "",
      }),
    );

    expect(scope.isDone()).toBe(true);
    expect(sent.query).toEqual({});
  });

  test("sends no pagination field when Pagination is not set", async () => {
    const { scope, sent } = captureQuery();

    await invoke(
      listCompanies,
      asConfigured({ ...params, pagination: undefined }),
    );

    expect(scope.isDone()).toBe(true);
    expect(sent.query).toEqual({
      company_id: "6",
      name: "Blue Sun",
      tag_id: "17513",
      segment_id: "5310d8e8598c9a0b24000005",
      order: "asc",
    });
  });

  test("Fetch All follows the starting_after cursor 50 records at a time and keeps the filters", async () => {
    const scope = nock(BASE)
      .get("/companies")
      .query({ ...filters, per_page: "50" })
      .reply(200, firstPage)
      .get("/companies")
      .query({ ...filters, per_page: "50", starting_after: "cursor-1" })
      .reply(200, listPage);

    const { result } = await invoke(listCompanies, {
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

  test("Fetch All follows a next-page link, as API 2.17 and later return", async () => {
    const scope = nock(BASE)
      .get("/companies")
      .query({ ...filters, per_page: "50" })
      .reply(200, {
        ...listPage,
        pages: {
          ...listPage.pages,
          next: `${BASE}/companies?per_page=50&page=2`,
        },
      })
      .get("/companies")
      .query({ ...filters, per_page: "50", page: "2" })
      .reply(200, { ...listPage, pages: { ...listPage.pages, next: null } });

    const { result } = await invoke(listCompanies, {
      ...params,
      fetchAll: true,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({
      data: {
        data: [...listPage.data, ...listPage.data],
        pages: { ...listPage.pages, next: null },
      },
    });
  });

  test("returns a single company as a one-item list", async () => {
    const [company] = listPage.data;
    nock(BASE).get("/companies").query(true).reply(200, company);

    const { result } = await invoke(listCompanies, params);

    expect(result).toEqual({ data: { data: [company], pages: null } });
  });

  test("Fetch All returns a single company as a one-item list", async () => {
    const [company] = listPage.data;
    const scope = nock(BASE)
      .get("/companies")
      .query({ ...filters, per_page: "50" })
      .reply(200, company);

    const { result } = await invoke(listCompanies, {
      ...params,
      fetchAll: true,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: { data: [company], pages: null } });
  });

  test("surfaces an API error", async () => {
    nock(BASE)
      .get("/companies")
      .query(true)
      .reply(401, {
        type: "error.list",
        errors: [{ code: "unauthorized", message: "Access Token Invalid" }],
      });

    await expect(invoke(listCompanies, params)).rejects.toThrow();
  });
});
