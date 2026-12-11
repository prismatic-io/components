import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getSiteHealthExamplePayload } from "../../examplePayloads/sites";
import { catalystFixture, queryOf, recordRequest } from "../../testHelpers";
import { getSiteHealth } from "./getSiteHealth";

const PATH = `${INTENT_API_BASE}/site-health`;

const inputs = {
  fetchAll: false,
  pagination: { offset: 1, limit: 25 },
  siteType: "building",
  timestamp: 1735689600000,
};

describe("getSiteHealth", () => {
  afterEach(() => nock.cleanAll());

  test("flattens its own pagination group onto the query", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({
        siteType: "building",
        offset: "1",
        limit: "25",
        timestamp: "1735689600000",
      })
      .reply(200, getSiteHealthExamplePayload.data);

    const { result } = await invoke(getSiteHealth, { connection, ...inputs });

    expect(result.data).toEqual(getSiteHealthExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(true).reply(500, { message: "internal error" });

    await expect(
      invoke(getSiteHealth, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("getSiteHealth request construction", () => {
  afterEach(() => nock.cleanAll());

  test("omits the unset site type, window and timestamp from the query", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get(`${INTENT_API_BASE}/site-health`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(getSiteHealth, {
      connection,
      fetchAll: false,
      pagination: { offset: undefined, limit: undefined },
      siteType: undefined,
      timestamp: undefined,
    });

    expect(sent.requests).toHaveLength(1);
    expect(queryOf(sent.requests[0].uri)).toEqual({});
  });
});

describe("getSiteHealth fetch all", () => {
  afterEach(() => nock.cleanAll());

  const healthRows = (count: number, first: number) =>
    Array.from({ length: count }, (_, index) => ({
      siteId: `site-${first + index}`,
      siteName: `Building ${first + index}`,
    }));

  test("reads every page at the endpoint's 50 row cap, on page boundaries", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({ offset: "1", limit: "50" })
      .reply(200, { response: healthRows(50, 1), version: "1.0" });
    scope
      .get(PATH)
      .query({ offset: "51", limit: "50" })
      .reply(200, { response: healthRows(3, 51), version: "1.0" });

    const { result } = await invoke(getSiteHealth, {
      connection,
      fetchAll: true,
      pagination: { offset: undefined, limit: undefined },
      siteType: undefined,
      timestamp: undefined,
    });

    expect(result.data).toEqual({ response: healthRows(53, 1) });
    expect(scope.isDone()).toBe(true);
  });

  test("never asks for more than 50 rows a page, whatever limit is typed", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({ response: healthRows(2, 1) });
    scope.get(PATH).query(true).reply(200, sent.reply);

    await invoke(getSiteHealth, {
      connection,
      fetchAll: true,
      pagination: { offset: undefined, limit: 500 },
      siteType: "area",
      timestamp: 1735689600000,
    });

    expect(sent.requests).toHaveLength(1);
    expect(queryOf(sent.requests[0].uri)).toEqual({
      siteType: "area",
      timestamp: "1735689600000",
      offset: "1",
      limit: "50",
    });
  });

  test("falls back to the endpoint's 25 row page for an offset on that boundary only", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({ offset: "26", limit: "25" })
      .reply(200, { response: healthRows(25, 26) });
    scope
      .get(PATH)
      .query({ offset: "51", limit: "25" })
      .reply(200, { response: healthRows(3, 51) });

    const { result } = await invoke(getSiteHealth, {
      connection,
      fetchAll: true,
      pagination: { offset: 26, limit: undefined },
      siteType: undefined,
      timestamp: undefined,
    });

    expect(result.data).toEqual({ response: healthRows(28, 26) });
    expect(scope.isDone()).toBe(true);
  });

  test("keeps the 50 row page when the typed offset is already a 50 row boundary", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({ offset: "51", limit: "50" })
      .reply(200, { response: healthRows(50, 51) });
    scope
      .get(PATH)
      .query({ offset: "101", limit: "50" })
      .reply(200, { response: healthRows(2, 101) });

    const { result } = await invoke(getSiteHealth, {
      connection,
      fetchAll: true,
      pagination: { offset: 51, limit: undefined },
      siteType: undefined,
      timestamp: undefined,
    });

    expect(result.data).toEqual({ response: healthRows(52, 51) });
    expect(scope.isDone()).toBe(true);
  });

  test("rejects an offset that is not a page boundary before calling the API", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({ response: [] });
    scope.get(PATH).query(true).reply(200, sent.reply);

    await expect(
      invoke(getSiteHealth, {
        connection,
        fetchAll: true,
        pagination: { offset: 2, limit: undefined },
        siteType: undefined,
        timestamp: undefined,
      }),
    ).rejects.toThrow(
      "Offset 2 is not a page boundary. With Fetch All and no Limit, or one above 50, use a multiple of 25 plus one, such as 1, 26, 51 or 76.",
    );
    expect(sent.requests).toHaveLength(0);
  });

  test("rejects an offset that is not a boundary of the typed limit", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({ response: [] });
    scope.get(PATH).query(true).reply(200, sent.reply);

    await expect(
      invoke(getSiteHealth, {
        connection,
        fetchAll: true,
        pagination: { offset: 16, limit: 10 },
        siteType: undefined,
        timestamp: undefined,
      }),
    ).rejects.toThrow(
      "Offset 16 is not a page boundary for a limit of 10. Use a multiple of 10 plus one, such as 1, 11, 21 or 31.",
    );
    expect(sent.requests).toHaveLength(0);
  });

  test("starts at the first record for an offset of 0, as the other list actions do", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({ offset: "1", limit: "50" })
      .reply(200, { response: healthRows(2, 1) });

    const { result } = await invoke(getSiteHealth, {
      connection,
      fetchAll: true,
      pagination: { offset: 0, limit: undefined },
      siteType: undefined,
      timestamp: undefined,
    });

    expect(result.data).toEqual({ response: healthRows(2, 1) });
    expect(scope.isDone()).toBe(true);
  });

  test("steps a typed limit from a typed offset on its boundary", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({ offset: "21", limit: "10" })
      .reply(200, { response: healthRows(10, 21) });
    scope
      .get(PATH)
      .query({ offset: "31", limit: "10" })
      .reply(200, { response: healthRows(3, 31) });

    const { result } = await invoke(getSiteHealth, {
      connection,
      fetchAll: true,
      pagination: { offset: 21, limit: 10 },
      siteType: undefined,
      timestamp: undefined,
    });

    expect(result.data).toEqual({ response: healthRows(13, 21) });
    expect(scope.isDone()).toBe(true);
  });

  test("checks a typed limit above 50 against the 50 row page it sends", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({ offset: "51", limit: "50" })
      .reply(200, { response: healthRows(4, 51) });

    const { result } = await invoke(getSiteHealth, {
      connection,
      fetchAll: true,
      pagination: { offset: 51, limit: 500 },
      siteType: undefined,
      timestamp: undefined,
    });

    expect(result.data).toEqual({ response: healthRows(4, 51) });
    expect(scope.isDone()).toBe(true);
  });

  test("falls back to the 25 row page for a typed limit above 50 whose boundary the cap misses", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({ offset: "76", limit: "25" })
      .reply(200, { response: healthRows(5, 76) });

    const { result } = await invoke(getSiteHealth, {
      connection,
      fetchAll: true,
      pagination: { offset: 76, limit: 75 },
      siteType: undefined,
      timestamp: undefined,
    });

    expect(result.data).toEqual({ response: healthRows(5, 76) });
    expect(scope.isDone()).toBe(true);
  });

  test("honors a smaller typed limit, stepping the offset by it", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({ offset: "1", limit: "10" })
      .reply(200, { response: healthRows(10, 1) });
    scope
      .get(PATH)
      .query({ offset: "11", limit: "10" })
      .reply(200, { response: healthRows(4, 11) });

    const { result } = await invoke(getSiteHealth, {
      connection,
      fetchAll: true,
      pagination: { offset: undefined, limit: 10 },
      siteType: undefined,
      timestamp: undefined,
    });

    expect(result.data).toEqual({ response: healthRows(14, 1) });
    expect(scope.isDone()).toBe(true);
  });

  test("stops when the endpoint serves the same page for every offset", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({ response: healthRows(50, 1) });
    scope.get(PATH).query(true).times(5).reply(200, sent.reply);

    const { result } = await invoke(getSiteHealth, {
      connection,
      fetchAll: true,
      pagination: { offset: undefined, limit: undefined },
      siteType: undefined,
      timestamp: undefined,
    });

    expect(sent.requests).toHaveLength(2);
    expect(result.data).toEqual({ response: healthRows(50, 1) });
  });

  test("returns the envelope of a single page when Fetch All is off", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({ offset: "51", limit: "50" })
      .reply(200, { response: healthRows(2, 51), version: "1.0" });

    const { result } = await invoke(getSiteHealth, {
      connection,
      fetchAll: false,
      pagination: { offset: 51, limit: 50 },
      siteType: undefined,
      timestamp: undefined,
    });

    expect(result.data).toEqual({
      response: healthRows(2, 51),
      version: "1.0",
    });
  });
});
