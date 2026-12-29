import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { oauth } from "../../connections/oauth";
import { SEARCH_MAX_PAGE_SIZE } from "../../constants";
import { searchFilesMicrosoftSearchExamplePayload } from "../../examplePayloads";
import { searchFilesMicrosoftSearchInputs } from "../../inputs";
import { searchFilesMicrosoftSearch } from "./searchFilesMicrosoftSearch";

const GRAPH = "https://graph.microsoft.com";
const connection = createConnection(
  oauth,
  {},
  { access_token: "eyJ0eXAiOiJKV1QiLCJub25jZSI6InNoYXJlcG9pbnQtdGVzdCJ9" },
);
const SITE_ID =
  "example.sharepoint.com,6c44888f-5883-4ef0-a542-d21a802cfea6,ed2d5d06-e192-4047-afa6-a5d7f25b3418";
const SITE_URL = "https://example.sharepoint.com/sites/ExampleSite";

const hit = (n: number) => ({
  hitId: `hit-${n}`,
  rank: n,
  summary: `snippet ${n}`,
  resource: {
    "@odata.type": "#microsoft.graph.driveItem",
    id: `item-${n}`,
    name: `file-${n}.docx`,
  },
});
const searchResponse = (hits: unknown[], total: number, moreResultsAvailable: boolean) => ({
  value: [{ searchTerms: ["obrien"], hitsContainers: [{ hits, total, moreResultsAvailable }] }],
});

type SearchBody = {
  requests: {
    entityTypes: string[];
    query: { queryString: string };
    from?: number;
    size?: number;
    region?: string;
  }[];
};

const bodies: SearchBody[] = [];
const mockSearch = (reply: Record<string, unknown>) =>
  nock(GRAPH, { reqheaders: { "content-type": "application/json" } })
    .post("/v1.0/search/query", (body: SearchBody) => {
      bodies.push(body);
      return true;
    })
    .reply(200, reply);

const baseInputs = {
  connection,
  query: "O'Brien",
  siteId: undefined,
  pagination: { size: undefined, from: undefined },
  fetchAll: false,
  region: undefined,
};

beforeAll(() => {
  nock.disableNetConnect();
});

beforeEach(() => {
  bodies.length = 0;
});

afterEach(() => {
  nock.cleanAll();
});

afterAll(() => {
  nock.enableNetConnect();
});

describe("searchFilesMicrosoftSearch", () => {
  test("posts a driveItem query and returns the hits container as-is", async () => {
    mockSearch(searchResponse([hit(1), hit(2)], 2, false));

    const { result } = await invoke(searchFilesMicrosoftSearch, baseInputs);

    expect(bodies).toEqual([
      { requests: [{ entityTypes: ["driveItem"], query: { queryString: "O'Brien" } }] },
    ]);
    expect(result).toEqual({
      data: { hits: [hit(1), hit(2)], total: 2, moreResultsAvailable: false },
    });
  });

  test("sends from and size, and region only when set", async () => {
    mockSearch(searchResponse([hit(3)], 30, true));

    const { result } = await invoke(searchFilesMicrosoftSearch, {
      ...baseInputs,
      pagination: { from: 25, size: 1 },
      region: "NAM",
    });

    expect(bodies[0].requests[0]).toEqual({
      entityTypes: ["driveItem"],
      query: { queryString: "O'Brien" },
      from: 25,
      size: 1,
      region: "NAM",
    });
    expect(result).toEqual({ data: { hits: [hit(3)], total: 30, moreResultsAvailable: true } });
  });

  test("scopes the query to the site with its site collection ID and web URL", async () => {
    nock(GRAPH)
      .get(`/v1.0/sites/${SITE_ID}`)
      .query({ $select: "id,webUrl" })
      .reply(200, { id: SITE_ID, webUrl: SITE_URL });
    mockSearch(searchResponse([hit(1)], 1, false));

    await invoke(searchFilesMicrosoftSearch, { ...baseInputs, siteId: SITE_ID });

    expect(bodies[0].requests[0].query.queryString).toBe(
      `O'Brien SiteId:6c44888f-5883-4ef0-a542-d21a802cfea6 path:"${SITE_URL}"`,
    );
  });

  test("limits the root site to its own site collection, which its web URL alone does not", async () => {
    const rootId =
      "example.sharepoint.com,211a65a3-4df7-4fc6-b9d3-dd558c6cf5b0,f78c5335-a39f-46a4-ae95-4290fa5ee78e";
    nock(GRAPH)
      .get("/v1.0/sites/root")
      .query({ $select: "id,webUrl" })
      .reply(200, { id: rootId, webUrl: "https://example.sharepoint.com" });
    mockSearch(searchResponse([], 0, false));

    await invoke(searchFilesMicrosoftSearch, { ...baseInputs, siteId: "root" });

    expect(bodies[0].requests[0].query.queryString).toBe(
      `O'Brien SiteId:211a65a3-4df7-4fc6-b9d3-dd558c6cf5b0 path:"https://example.sharepoint.com"`,
    );
  });

  test("scopes the query by web URL alone when the site ID has no site collection segment", async () => {
    nock(GRAPH)
      .get("/v1.0/sites/site-1")
      .query({ $select: "id,webUrl" })
      .reply(200, { id: "site-1", webUrl: SITE_URL });
    mockSearch(searchResponse([hit(1)], 1, false));

    await invoke(searchFilesMicrosoftSearch, { ...baseInputs, siteId: "site-1" });

    expect(bodies[0].requests[0].query.queryString).toBe(`O'Brien path:"${SITE_URL}"`);
  });

  test("does not look up a site or append a path clause when no site is given", async () => {
    mockSearch(searchResponse([], 0, false));

    await invoke(searchFilesMicrosoftSearch, baseInputs);

    expect(bodies[0].requests[0].query.queryString).toBe("O'Brien");
  });

  test("returns empty hits when Graph answers without a hits container", async () => {
    mockSearch({
      value: [{ searchTerms: [], hitsContainers: [{ total: 0, moreResultsAvailable: false }] }],
    });

    const { result } = await invoke(searchFilesMicrosoftSearch, baseInputs);

    expect(result).toEqual({ data: { hits: [], total: 0, moreResultsAvailable: false } });
  });

  test("returns empty hits when Graph answers with no containers at all", async () => {
    mockSearch({ value: [{ searchTerms: [], hitsContainers: [] }] });

    const { result } = await invoke(searchFilesMicrosoftSearch, baseInputs);

    expect(result).toEqual({ data: { hits: [], total: 0, moreResultsAvailable: false } });
  });

  test("Fetch All pages with from and size until moreResultsAvailable is false, ignoring total", async () => {
    mockSearch(searchResponse([hit(1), hit(2)], 99, true));
    mockSearch(searchResponse([hit(3)], 3, false));

    const { result } = await invoke(searchFilesMicrosoftSearch, {
      ...baseInputs,
      fetchAll: true,
      pagination: { size: 2, from: undefined },
    });

    expect(bodies.map((b) => [b.requests[0].from, b.requests[0].size])).toEqual([
      [0, 2],
      [2, 2],
    ]);
    expect(result).toEqual({
      data: { hits: [hit(1), hit(2), hit(3)], total: 3, moreResultsAvailable: false },
    });
  });

  test("Fetch All starts at From and defaults the page size to the maximum", async () => {
    mockSearch(searchResponse([hit(1)], 1, false));

    await invoke(searchFilesMicrosoftSearch, {
      ...baseInputs,
      fetchAll: true,
      pagination: { from: 10, size: undefined },
    });

    expect(bodies[0].requests[0].from).toBe(10);
    expect(bodies[0].requests[0].size).toBe(SEARCH_MAX_PAGE_SIZE);
  });

  test("Fetch All stops on an empty page even if more results are claimed", async () => {
    mockSearch(searchResponse([], 5, true));

    const { result } = await invoke(searchFilesMicrosoftSearch, { ...baseInputs, fetchAll: true });

    expect(bodies).toHaveLength(1);
    expect(result).toEqual({ data: { hits: [], total: 5, moreResultsAvailable: true } });
  });

  test("surfaces the Graph error, such as a missing region on app-only connections", async () => {
    nock(GRAPH)
      .post("/v1.0/search/query")
      .reply(400, {
        error: {
          code: "BadRequest",
          message: "Region is required when request with application permission.",
        },
      });

    await expect(invoke(searchFilesMicrosoftSearch, baseInputs)).rejects.toThrow(
      "Request failed with status code 400",
    );
  });

  test("the example payload has the output shape", () => {
    expect(searchFilesMicrosoftSearchExamplePayload.data).toEqual({
      hits: expect.any(Array),
      total: expect.any(Number),
      moreResultsAvailable: expect.any(Boolean),
    });
  });
});

describe("searchFilesMicrosoftSearch inputs", () => {
  const { query, siteId, pagination, fetchAll, region } = searchFilesMicrosoftSearchInputs;
  const { from, size } = pagination.inputs;

  test("query keeps a string and turns a missing value into an empty string", () => {
    expect(query.clean?.("report path:x")).toBe("report path:x");
    expect(query.clean?.(undefined)).toBe("");
  });

  test.each([
    ["siteId", siteId],
    ["region", region],
  ])("%s becomes undefined when blank", (_name, def) => {
    expect(def.clean?.("")).toBeUndefined();
    expect(def.clean?.(undefined)).toBeUndefined();
    expect(def.clean?.("NAM")).toBe("NAM");
  });

  test("from and size become numbers, and blank becomes undefined", () => {
    for (const def of [from, size]) {
      expect(def.clean?.("")).toBeUndefined();
      expect(def.clean?.(undefined)).toBeUndefined();
      expect(def.clean?.("10")).toBe(10);
    }
  });
  test("fetchAll coerces to a boolean", () => {
    expect(fetchAll.clean?.("true")).toBe(true);
    expect(fetchAll.clean?.(undefined)).toBe(false);
  });

  test("the site is optional and wired to the sites data source", () => {
    expect(siteId.required).toBe(false);
    expect(siteId.dataSource).toBe("listSites");
  });
});

describe("searchFilesMicrosoftSearch paging validation", () => {
  test.each([
    [
      { size: SEARCH_MAX_PAGE_SIZE + 1 },
      `Size must be a whole number between 1 and ${SEARCH_MAX_PAGE_SIZE}.`,
    ],
    [{ size: 0 }, `Size must be a whole number between 1 and ${SEARCH_MAX_PAGE_SIZE}.`],
    [{ size: 2.5 }, `Size must be a whole number between 1 and ${SEARCH_MAX_PAGE_SIZE}.`],
    [{ from: -1 }, "From must be a whole number of 0 or more."],
    [{ from: 2.5 }, "From must be a whole number of 0 or more."],
  ])("rejects %o before any request to Microsoft", async (pagination, message) => {
    await expect(
      invoke(searchFilesMicrosoftSearch, {
        ...baseInputs,
        siteId: "site-1",
        pagination: { size: undefined, from: undefined, ...pagination },
      }),
    ).rejects.toThrow(message);
  });
});
