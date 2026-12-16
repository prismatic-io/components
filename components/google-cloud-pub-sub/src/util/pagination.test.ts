import { util } from "@prismatic-io/spectral";
import { describe, expect, test, vi } from "vitest";
import { paginateAll } from "./pagination";

type ListParams = { project: string; pageSize?: number; pageToken?: string };

const pages: Record<string, { data: { topics?: { name: string }[]; nextPageToken?: string } }> = {
  first: { data: { topics: [{ name: "t1" }, { name: "t2" }], nextPageToken: "token-2" } },
  "token-2": { data: { topics: [{ name: "t3" }], nextPageToken: "token-3" } },
  "token-3": { data: { topics: [{ name: "t4" }] } },
};

const fakeList = () =>
  vi.fn(async (params: ListParams) => pages[util.types.toString(params.pageToken, "first")]);

describe("paginateAll", () => {
  test("fetches a single page and passes pageToken and pageSize through when fetchAll is off", async () => {
    const list = fakeList();
    const result = await paginateAll<{ name: string }, ListParams>(
      list,
      { project: "projects/p", pageSize: 2, pageToken: "token-2" },
      "topics",
      false,
    );
    expect(list).toHaveBeenCalledTimes(1);
    expect(list).toHaveBeenCalledWith({ project: "projects/p", pageSize: 2, pageToken: "token-2" });
    expect(result).toEqual({ topics: [{ name: "t3" }], nextPageToken: "token-3" });
  });

  test("walks every page, sending each next token, and merges the items when fetchAll is on", async () => {
    const list = fakeList();
    const result = await paginateAll<{ name: string }, ListParams>(
      list,
      { project: "projects/p", pageSize: 2 },
      "topics",
      true,
    );
    expect(list).toHaveBeenCalledTimes(3);
    expect(list).toHaveBeenNthCalledWith(1, { project: "projects/p", pageSize: 2 });
    expect(list).toHaveBeenNthCalledWith(2, {
      project: "projects/p",
      pageSize: 2,
      pageToken: "token-2",
    });
    expect(list).toHaveBeenNthCalledWith(3, {
      project: "projects/p",
      pageSize: 2,
      pageToken: "token-3",
    });
    expect(result).toEqual({
      topics: [{ name: "t1" }, { name: "t2" }, { name: "t3" }, { name: "t4" }],
      nextPageToken: undefined,
    });
  });

  test("returns an empty list when the response has no items", async () => {
    const list = vi.fn(async () => ({ data: {} }));
    const result = await paginateAll<{ name: string }, ListParams>(
      list,
      { project: "projects/p" },
      "topics",
      true,
    );
    expect(list).toHaveBeenCalledTimes(1);
    expect(result).toEqual({ topics: [], nextPageToken: undefined });
  });
});
