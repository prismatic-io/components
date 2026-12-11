import nock from "nock";
import { afterEach, describe, expect, test, vi } from "vitest";
import { INTENT_API_BASE, MAX_PAGES } from "../constants";
import { catalystClient, catalystFixture } from "../testHelpers";
import { fetchPaginated } from "./pagination";

vi.mock("../constants", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../constants")>()),
  MAX_PAGES: 5,
}));

const PATH = `${INTENT_API_BASE}/network-device`;

const device = (index: number) => ({
  id: `device-${index}`,
  hostname: `switch-${index}`,
});

describe("fetchPaginated page cap", () => {
  afterEach(() => nock.cleanAll());

  test("fails at the MAX_PAGES guard instead of returning a truncated list", async () => {
    expect(MAX_PAGES).toBe(5);
    const fixture = catalystFixture();
    const client = await catalystClient(fixture);
    let requested = 0;
    fixture.scope
      .get(PATH)
      .query(true)
      .times(MAX_PAGES + 1)
      .reply(200, () => {
        requested += 1;
        return {
          response: [device(requested * 2 - 1), device(requested * 2)],
          version: "1.0",
        };
      });

    await expect(
      fetchPaginated(client, {
        path: PATH,
        fetchAll: true,
        limit: 2,
      }),
    ).rejects.toThrow(
      `Stopped after ${MAX_PAGES} pages of 2 records without reaching the end`,
    );

    expect(requested).toBe(MAX_PAGES);
  });

  test("returns when the last page the cap allows comes back short", async () => {
    const fixture = catalystFixture();
    const client = await catalystClient(fixture);
    let requested = 0;
    fixture.scope
      .get(PATH)
      .query(true)
      .times(MAX_PAGES)
      .reply(200, () => {
        requested += 1;
        return {
          response:
            requested < MAX_PAGES
              ? [device(requested * 2 - 1), device(requested * 2)]
              : [device(requested * 2 - 1)],
          version: "1.0",
        };
      });

    const results = await fetchPaginated(client, {
      path: PATH,
      fetchAll: true,
      limit: 2,
    });

    expect(requested).toBe(MAX_PAGES);
    expect(results).toHaveLength(MAX_PAGES * 2 - 1);
  });
});
