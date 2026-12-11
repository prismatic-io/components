import type { HttpClient } from "@prismatic-io/spectral/dist/clients/http";
import nock from "nock";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { DEFAULT_PAGE_SIZE, INTENT_API_BASE } from "../constants";
import { catalystClient, catalystFixture } from "../testHelpers";
import { boundaryPageSize, fetchPaginated } from "./pagination";

const PATH = `${INTENT_API_BASE}/network-device`;
const SITE_PATH = `${INTENT_API_BASE}/site`;

const device = (index: number) => ({
  id: `device-${index}`,
  hostname: `switch-${index}`,
});

const page = (rows: unknown[]) => ({ response: rows, version: "1.0" });

let fixture: ReturnType<typeof catalystFixture>;
let client: HttpClient;
let scope: nock.Scope;

beforeEach(async () => {
  fixture = catalystFixture();
  scope = fixture.scope;
  client = await catalystClient(fixture);
});

afterEach(() => nock.cleanAll());

describe("fetchPaginated offset handling", () => {
  test("starts at the one-based first offset, not zero", async () => {
    scope
      .get(PATH)
      .query({ offset: "1", limit: "2" })
      .reply(200, page([device(1)]));

    const results = await fetchPaginated(client, {
      path: PATH,
      fetchAll: false,
      limit: 2,
    });

    expect(results).toEqual([device(1)]);
    expect(scope.isDone()).toBe(true);
  });

  test("rewrites a zero offset to the one-based first offset", async () => {
    scope
      .get(PATH)
      .query({ offset: "1", limit: "2" })
      .reply(200, page([device(1)]));

    const results = await fetchPaginated(client, {
      path: PATH,
      fetchAll: false,
      offset: 0,
      limit: 2,
    });

    expect(results).toEqual([device(1)]);
    expect(scope.isDone()).toBe(true);
  });

  test("honors a caller-supplied offset above one", async () => {
    scope
      .get(PATH)
      .query({ offset: "51", limit: "25" })
      .reply(200, page([device(51)]));

    const results = await fetchPaginated(client, {
      path: PATH,
      fetchAll: false,
      offset: 51,
      limit: 25,
    });

    expect(results).toEqual([device(51)]);
    expect(scope.isDone()).toBe(true);
  });

  test("rewrites a zero limit to the default page size", async () => {
    scope
      .get(PATH)
      .query({ offset: "1", limit: `${DEFAULT_PAGE_SIZE}` })
      .reply(200, page([device(1)]));

    const results = await fetchPaginated(client, {
      path: PATH,
      fetchAll: false,
      limit: 0,
    });

    expect(results).toEqual([device(1)]);
    expect(scope.isDone()).toBe(true);
  });

  test("defaults the limit to the default page size when none is given", async () => {
    scope
      .get(PATH)
      .query({ offset: "1", limit: `${DEFAULT_PAGE_SIZE}` })
      .reply(200, page([device(1)]));

    await fetchPaginated(client, { path: PATH, fetchAll: false });

    expect(scope.isDone()).toBe(true);
  });

  test("merges caller parameters into every page request", async () => {
    scope
      .get(PATH)
      .query({ family: "Routers", offset: "1", limit: "2" })
      .reply(200, page([device(1)]));

    await fetchPaginated(client, {
      path: PATH,
      params: { family: "Routers", role: undefined },
      fetchAll: false,
      limit: 2,
    });

    expect(scope.isDone()).toBe(true);
  });
});

describe("fetchPaginated paging", () => {
  test("reads a single page when Fetch All is off, even on a full page", async () => {
    scope
      .get(PATH)
      .query({ offset: "1", limit: "2" })
      .reply(200, page([device(1), device(2)]));

    const results = await fetchPaginated(client, {
      path: PATH,
      fetchAll: false,
      limit: 2,
    });

    expect(results).toEqual([device(1), device(2)]);
    expect(scope.isDone()).toBe(true);
  });

  test("advances the offset by exactly the limit across pages", async () => {
    scope
      .get(PATH)
      .query({ offset: "1", limit: "2" })
      .reply(200, page([device(1), device(2)]));
    scope
      .get(PATH)
      .query({ offset: "3", limit: "2" })
      .reply(200, page([device(3), device(4)]));
    scope
      .get(PATH)
      .query({ offset: "5", limit: "2" })
      .reply(200, page([device(5)]));

    const results = await fetchPaginated(client, {
      path: PATH,
      fetchAll: true,
      limit: 2,
    });

    expect(results).toEqual([
      device(1),
      device(2),
      device(3),
      device(4),
      device(5),
    ]);
    expect(scope.isDone()).toBe(true);
  });

  test("stops on a short page", async () => {
    scope
      .get(PATH)
      .query({ offset: "1", limit: "3" })
      .reply(200, page([device(1), device(2)]));

    const results = await fetchPaginated(client, {
      path: PATH,
      fetchAll: true,
      limit: 3,
    });

    expect(results).toEqual([device(1), device(2)]);
    expect(scope.isDone()).toBe(true);
  });

  test("stops on an empty first page", async () => {
    scope.get(PATH).query({ offset: "1", limit: "2" }).reply(200, page([]));

    const results = await fetchPaginated(client, {
      path: PATH,
      fetchAll: true,
      limit: 2,
    });

    expect(results).toEqual([]);
    expect(scope.isDone()).toBe(true);
  });

  test("treats a missing response array as an empty page", async () => {
    scope.get(PATH).query({ offset: "1", limit: "2" }).reply(200, {});

    const results = await fetchPaginated(client, {
      path: PATH,
      fetchAll: true,
      limit: 2,
    });

    expect(results).toEqual([]);
  });
});

describe("fetchPaginated cross-page dedupe", () => {
  const globalRoot = { id: "global-root", name: "Global" };

  test("drops rows already collected and stops when a page adds nothing new", async () => {
    scope
      .get(SITE_PATH)
      .query({ offset: "1", limit: "2" })
      .reply(200, page([globalRoot, device(1), device(2)]));
    scope
      .get(SITE_PATH)
      .query({ offset: "3", limit: "2" })
      .reply(200, page([globalRoot, device(3), device(4)]));
    scope
      .get(SITE_PATH)
      .query({ offset: "5", limit: "2" })
      .reply(200, page([globalRoot, device(3), device(4)]));

    const results = await fetchPaginated(client, {
      path: SITE_PATH,
      fetchAll: true,
      limit: 2,
    });

    expect(results).toEqual([
      globalRoot,
      device(1),
      device(2),
      device(3),
      device(4),
    ]);
    expect(scope.isDone()).toBe(true);
    expect(nock.pendingMocks()).toEqual([]);
  });

  test("recognizes identity on instanceUuid and taskId as well as id", async () => {
    const byInstanceUuid = { instanceUuid: "member-1" };
    const byTaskId = { taskId: "task-1" };

    scope
      .get(PATH)
      .query({ offset: "1", limit: "2" })
      .reply(200, page([byInstanceUuid, byTaskId]));
    scope
      .get(PATH)
      .query({ offset: "3", limit: "2" })
      .reply(200, page([byInstanceUuid, byTaskId]));

    const results = await fetchPaginated(client, {
      path: PATH,
      fetchAll: true,
      limit: 2,
    });

    expect(results).toEqual([byInstanceUuid, byTaskId]);
    expect(scope.isDone()).toBe(true);
  });

  test("recognizes a row with only a siteId, as a site health entry has", async () => {
    const health = { siteId: "site-1", siteName: "Building 1" };

    scope
      .get(PATH)
      .query({ offset: "1", limit: "1" })
      .reply(200, page([health]));
    scope
      .get(PATH)
      .query({ offset: "2", limit: "1" })
      .reply(200, page([health]));

    const results = await fetchPaginated(client, {
      path: PATH,
      fetchAll: true,
      limit: 1,
    });

    expect(results).toEqual([health]);
    expect(scope.isDone()).toBe(true);
  });

  test("lets an id outrank a shared siteId, so distinct rows are both kept", async () => {
    const first = { id: "device-1", siteId: "site-1" };
    const second = { id: "device-2", siteId: "site-1" };

    scope
      .get(PATH)
      .query({ offset: "1", limit: "2" })
      .reply(200, page([first, second]));
    scope.get(PATH).query({ offset: "3", limit: "2" }).reply(200, page([]));

    const results = await fetchPaginated(client, {
      path: PATH,
      fetchAll: true,
      limit: 2,
    });

    expect(results).toEqual([first, second]);
  });

  test("keeps rows whose identity is not a string, so they bypass dedupe", async () => {
    const numericId = { id: 7, name: "numeric" };

    scope
      .get(PATH)
      .query({ offset: "1", limit: "2" })
      .reply(200, page([numericId, device(1)]));
    scope
      .get(PATH)
      .query({ offset: "3", limit: "2" })
      .reply(200, page([numericId, device(1)]));
    scope.get(PATH).query({ offset: "5", limit: "2" }).reply(200, page([]));

    const results = await fetchPaginated(client, {
      path: PATH,
      fetchAll: true,
      limit: 2,
    });

    expect(results).toEqual([numericId, device(1), numericId]);
    expect(scope.isDone()).toBe(true);
  });

  test("keeps primitive rows, which carry no identity at all", async () => {
    scope
      .get(PATH)
      .query({ offset: "1", limit: "3" })
      .reply(200, page(["show version", "show version"]));

    const results = await fetchPaginated(client, {
      path: PATH,
      fetchAll: true,
      limit: 3,
    });

    expect(results).toEqual(["show version", "show version"]);
  });
});

describe("boundaryPageSize", () => {
  test.each([
    [1, [50, 25], 50],
    [51, [50, 25], 50],
    [26, [50, 25], 25],
    [16, [10], undefined],
    [2, [50, 25], undefined],
    [1.5, [50, 25], undefined],
  ])("offset %s with pages %j picks %s", (offset, pageSizes, expected) => {
    expect(boundaryPageSize(offset, pageSizes)).toBe(expected);
  });
});
