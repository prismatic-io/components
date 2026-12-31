import { DATA_SOURCE_TIME_BUDGET_MS } from "../constants";
import type { Page, PagesWithinBudget } from "../types";

export const dataSourceDeadline = (budgetMs: number = DATA_SOURCE_TIME_BUDGET_MS): number =>
  Date.now() + budgetMs;

export async function fetchPagesWithinBudget<TItem>({
  fetchPage,
  deadline,
  maxItems,
  alwaysFetchFirstPage = false,
}: {
  fetchPage: (cursor?: string) => Promise<Page<TItem>>;
  deadline: number;
  maxItems?: number;
  alwaysFetchFirstPage?: boolean;
}): Promise<PagesWithinBudget<TItem>> {
  const items: TItem[] = [];
  let cursor: string | undefined;
  let firstPage = true;

  do {
    const pastDeadline = Date.now() >= deadline;
    if (pastDeadline && !(firstPage && alwaysFetchFirstPage)) {
      return { items, truncated: true, reason: "deadline" };
    }
    firstPage = false;
    const page = await fetchPage(cursor);
    items.push(...page.items);
    if (maxItems !== undefined && items.length >= maxItems) {
      return {
        items: items.slice(0, maxItems),
        truncated: items.length > maxItems || Boolean(page.nextCursor),
        reason: "maxItems",
      };
    }
    cursor = page.nextCursor || undefined;
  } while (cursor);

  return { items, truncated: false };
}

export const mapWithConcurrency = async <T, R>(
  items: T[],
  limit: number,
  fn: (item: T) => Promise<R>,
): Promise<R[]> => {
  const results: R[] = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index]);
    }
  });
  await Promise.all(workers);
  return results;
};
