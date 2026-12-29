import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { oauth } from "../../connections";
import {
  BASE_URL,
  DEFAULT_TIMEOUT,
  SEARCH_MAX_PAGE_SIZE,
} from "../../constants";
import { searchFilesMicrosoftSearchExamplePayload } from "../../examplePayloads";
import { searchFilesMicrosoftSearchInputs } from "../../inputs";
import { searchFilesMicrosoftSearch } from "./searchFilesMicrosoftSearch";

const connection = createConnection(
  oauth,
  {},
  { access_token: "eyJ0eXAiOiJKV1QiLCJub25jZSI6Im9uZWRyaXZlLXRlc3QifQ" },
);

type SearchBody = {
  requests: { from?: number; size?: number }[];
};

const hit = (n: number) => ({
  hitId: `hit-${n}`,
  rank: n,
  summary: `Summary ${n}`,
  resource: { "@odata.type": "#microsoft.graph.driveItem", name: `f${n}.txt` },
});

const respond = (
  hits: unknown[],
  moreResultsAvailable: boolean,
  total = hits.length,
) => ({
  value: [
    {
      searchTerms: ["obrien"],
      hitsContainers: [{ hits, total, moreResultsAvailable }],
    },
  ],
});

beforeAll(() => {
  nock.disableNetConnect();
});

afterEach(() => {
  nock.cleanAll();
});

afterAll(() => {
  nock.enableNetConnect();
});

const paging = ({ size, from }: { size?: number; from?: number } = {}) => ({
  pagination: { size, from },
});

describe("searchFilesMicrosoftSearch", () => {
  test("posts the driveItem query as JSON and returns the hits container", async () => {
    let body: unknown;
    let contentType: unknown;
    nock(BASE_URL)
      .post("/search/query", (b: SearchBody) => {
        body = b;
        return true;
      })
      .reply(function () {
        contentType = this.req.headers["content-type"];
        return [200, respond([hit(1), hit(2)], true, 14)];
      });

    const { result } = await invoke(searchFilesMicrosoftSearch, {
      connection,
      queryString: "O'Brien",
      ...paging({ from: 5, size: 2 }),
      fetchAll: false,
    });

    expect(body).toEqual({
      requests: [
        {
          entityTypes: ["driveItem"],
          query: { queryString: "O'Brien" },
          from: 5,
          size: 2,
        },
      ],
    });
    expect(String(contentType)).toContain("application/json");
    expect(result).toEqual({
      data: { hits: [hit(1), hit(2)], total: 14, moreResultsAvailable: true },
    });
  });

  test("leaves from and size out of the request when they are blank", async () => {
    let body: unknown;
    nock(BASE_URL)
      .post("/search/query", (b: SearchBody) => {
        body = b;
        return true;
      })
      .reply(200, respond([hit(1)], false));

    await invoke(searchFilesMicrosoftSearch, {
      connection,
      queryString: "O'Brien",
      ...paging(),
      fetchAll: false,
    });

    expect(body).toStrictEqual({
      requests: [
        { entityTypes: ["driveItem"], query: { queryString: "O'Brien" } },
      ],
    });
  });

  test("returns an empty container when Graph sends no hits container", async () => {
    nock(BASE_URL).post("/search/query").reply(200, { value: [] });

    const { result } = await invoke(searchFilesMicrosoftSearch, {
      connection,
      queryString: "a",
      ...paging(),
      fetchAll: false,
    });

    expect(result).toEqual({
      data: { hits: [], total: 0, moreResultsAvailable: false },
    });
  });

  test("Fetch All pages with from and size until moreResultsAvailable is false", async () => {
    const bodies: SearchBody[] = [];
    nock(BASE_URL)
      .post("/search/query", (b: SearchBody) => {
        bodies.push(b);
        return true;
      })
      .reply(200, respond([hit(1), hit(2)], true, 99))
      .post("/search/query")
      .reply(200, respond([hit(3), hit(4)], true, 99))
      .post("/search/query")
      .reply(200, respond([hit(5)], false, 5));

    const { result } = await invoke(searchFilesMicrosoftSearch, {
      connection,
      queryString: "a",
      ...paging({ size: 2 }),
      fetchAll: true,
    });

    expect(bodies[0].requests[0]).toMatchObject({ from: 0, size: 2 });
    expect(result).toEqual({
      data: {
        hits: [hit(1), hit(2), hit(3), hit(4), hit(5)],
        total: 5,
        moreResultsAvailable: false,
      },
    });
  });

  test("Fetch All advances from by the hits received and uses the maximum page size by default", async () => {
    const bodies: SearchBody[] = [];
    nock(BASE_URL)
      .post("/search/query", (b: SearchBody) => {
        bodies.push(b);
        return true;
      })
      .times(2)
      .reply(() => [
        200,
        bodies.length === 1
          ? respond([hit(1), hit(2), hit(3)], true)
          : respond([hit(4)], false),
      ]);

    await invoke(searchFilesMicrosoftSearch, {
      connection,
      queryString: "a",
      ...paging({ from: 10 }),
      fetchAll: true,
    });

    expect(bodies[0].requests[0]).toMatchObject({
      from: 10,
      size: SEARCH_MAX_PAGE_SIZE,
    });
    expect(bodies[1].requests[0].from).toBe(13);
  });

  test("Fetch All stops when a page comes back empty even if more is claimed", async () => {
    nock(BASE_URL)
      .post("/search/query")
      .reply(200, respond([hit(1)], true))
      .post("/search/query")
      .reply(200, respond([], true));

    const { result } = await invoke(searchFilesMicrosoftSearch, {
      connection,
      queryString: "a",
      ...paging(),
      fetchAll: true,
    });

    expect((result as { data: { hits: unknown[] } }).data.hits).toEqual([
      hit(1),
    ]);
  });

  test("rejects on an API error", async () => {
    nock(BASE_URL)
      .post("/search/query")
      .reply(400, {
        error: {
          code: "BadRequest",
          message:
            "Region is required when request with application permission.",
        },
      });

    await expect(
      invoke(searchFilesMicrosoftSearch, {
        connection,
        queryString: "a",
        ...paging(),
        fetchAll: false,
      }),
    ).rejects.toThrow("Status: 400 code: BadRequest");
  });

  test("example payload matches the container shape", () => {
    expect(searchFilesMicrosoftSearchExamplePayload.data).toHaveProperty(
      "hits",
    );
  });

  test("waits for a search slower than the component's default timeout", async () => {
    nock(BASE_URL)
      .post("/search/query")
      .delay(DEFAULT_TIMEOUT + 500)
      .reply(200, respond([hit(1)], false));

    const { result } = await invoke(searchFilesMicrosoftSearch, {
      connection,
      queryString: "O'Brien",
      fetchAll: false,
      ...paging(),
    });

    expect(result).toEqual({
      data: { hits: [hit(1)], total: 1, moreResultsAvailable: false },
    });
  }, 10_000);
});

describe("searchFilesMicrosoftSearch inputs", () => {
  const { queryString, pagination } = searchFilesMicrosoftSearchInputs;
  const { from, size } = pagination.inputs;

  test("queryString is trimmed", () => {
    expect(queryString.clean?.("  O'Brien ")).toBe("O'Brien");
  });

  test("from and size become numbers, and blank becomes undefined", () => {
    for (const def of [from, size]) {
      expect(def.clean?.("")).toBeUndefined();
      expect(def.clean?.(undefined)).toBeUndefined();
      expect(def.clean?.("10")).toBe(10);
    }
  });
  test("pagination groups Size then From", () => {
    expect(Object.keys(searchFilesMicrosoftSearchInputs)).toEqual([
      "connection",
      "queryString",
      "fetchAll",
      "pagination",
    ]);
    expect(Object.keys(pagination.inputs)).toEqual(["size", "from"]);
  });
});

describe("searchFilesMicrosoftSearch paging validation", () => {
  test.each([
    [
      { size: SEARCH_MAX_PAGE_SIZE + 1 },
      `Size must be a whole number between 1 and ${SEARCH_MAX_PAGE_SIZE}.`,
    ],
    [
      { size: 0 },
      `Size must be a whole number between 1 and ${SEARCH_MAX_PAGE_SIZE}.`,
    ],
    [
      { size: 2.5 },
      `Size must be a whole number between 1 and ${SEARCH_MAX_PAGE_SIZE}.`,
    ],
    [{ from: -1 }, "From must be a whole number of 0 or more."],
    [{ from: 2.5 }, "From must be a whole number of 0 or more."],
  ])(
    "rejects %o before any request to Microsoft",
    async (pagination, message) => {
      await expect(
        invoke(searchFilesMicrosoftSearch, {
          connection,
          queryString: "a",
          fetchAll: false,
          ...paging(pagination),
        }),
      ).rejects.toThrow(message);
    },
  );
});
