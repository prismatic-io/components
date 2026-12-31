import { dataSourceDeadline, fetchPagesWithinBudget, mapWithConcurrency } from "./dataSourcePaging";

describe("fetchPagesWithinBudget", () => {
  afterEach(() => vi.restoreAllMocks());

  test("collects every page when the list ends before the deadline", async () => {
    const pages: Record<string, { items: number[]; nextCursor?: string }> = {
      first: { items: [1, 2], nextCursor: "p2" },
      p2: { items: [3] },
    };

    const result = await fetchPagesWithinBudget({
      deadline: dataSourceDeadline(),
      fetchPage: async (cursor) => pages[cursor ?? "first"],
    });

    expect(result).toEqual({ items: [1, 2, 3], truncated: false });
  });

  test("returns what it collected once the deadline passes", async () => {
    const now = vi.spyOn(Date, "now");
    now.mockReturnValueOnce(0).mockReturnValueOnce(5_000).mockReturnValue(25_000);
    const fetchPage = vi.fn(async () => ({ items: ["a"], nextCursor: "more" }));

    const result = await fetchPagesWithinBudget({ deadline: 20_000, fetchPage });

    expect(fetchPage).toHaveBeenCalledTimes(2);
    expect(result).toEqual({ items: ["a", "a"], truncated: true, reason: "deadline" });
  });

  test("requests the first page past the deadline when asked to", async () => {
    vi.spyOn(Date, "now").mockReturnValue(25_000);
    const fetchPage = vi.fn(async () => ({ items: ["a"], nextCursor: "more" }));

    const result = await fetchPagesWithinBudget({
      deadline: 20_000,
      fetchPage,
      alwaysFetchFirstPage: true,
    });

    expect(fetchPage).toHaveBeenCalledTimes(1);
    expect(result).toEqual({ items: ["a"], truncated: true, reason: "deadline" });
  });

  test("stops at the item cap", async () => {
    const result = await fetchPagesWithinBudget({
      deadline: dataSourceDeadline(),
      maxItems: 3,
      fetchPage: async () => ({ items: [1, 2], nextCursor: "more" }),
    });

    expect(result).toEqual({ items: [1, 2, 1], truncated: true, reason: "maxItems" });
  });
});

describe("mapWithConcurrency", () => {
  test("keeps the input order and never exceeds the limit", async () => {
    let inFlight = 0;
    let peak = 0;
    const result = await mapWithConcurrency([30, 10, 20, 0, 5], 2, async (delay) => {
      inFlight++;
      peak = Math.max(peak, inFlight);
      await new Promise((resolve) => setTimeout(resolve, delay));
      inFlight--;
      return delay * 2;
    });

    expect(result).toEqual([60, 20, 40, 0, 10]);
    expect(peak).toBe(2);
  });
});
