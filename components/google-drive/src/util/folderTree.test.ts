import { chunk, walkFolderTree } from "./folderTree";

const tree: Record<string, string[]> = {
  root: ["child", "other-child"],
  child: ["grandchild"],
  "other-child": ["grandchild"],
  grandchild: ["root"],
};

const listChildren = vi.fn(async (parentIds: string[]) => ({
  items: parentIds.flatMap((id) => tree[id] ?? []),
  truncated: false,
}));

describe("walkFolderTree", () => {
  afterEach(() => vi.restoreAllMocks());

  test("returns the folder and every folder below it, one level at a time", async () => {
    const result = await walkFolderTree({
      rootId: "root",
      deadline: Date.now() + 20_000,
      listChildren,
      groupSize: 40,
      concurrency: 5,
    });

    expect(result).toEqual({
      ids: ["root", "child", "other-child", "grandchild"],
      truncated: false,
    });
    expect(listChildren.mock.calls.map(([ids]) => ids)).toEqual([
      ["root"],
      ["child", "other-child"],
      ["grandchild"],
    ]);
  });

  test("asks for each level in groups of at most groupSize", async () => {
    const calls: string[][] = [];
    await walkFolderTree({
      rootId: "root",
      deadline: Date.now() + 20_000,
      listChildren: async (ids) => {
        calls.push(ids);
        return { items: ids[0] === "root" ? ["a", "b", "c"] : [], truncated: false };
      },
      groupSize: 2,
      concurrency: 5,
    });

    expect(calls).toEqual([["root"], ["a", "b"], ["c"]]);
  });

  test("stops at the deadline and reports the walk as cut short", async () => {
    const now = vi.spyOn(Date, "now");
    now.mockReturnValueOnce(0).mockReturnValue(30_000);

    const result = await walkFolderTree({
      rootId: "root",
      deadline: 20_000,
      listChildren,
      groupSize: 40,
      concurrency: 5,
    });

    expect(result).toEqual({ ids: ["root", "child", "other-child"], truncated: true });
  });
});

describe("chunk", () => {
  test("splits into groups of at most the given size", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });
});
