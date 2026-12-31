import type { PagesWithinBudget } from "../types";
import { mapWithConcurrency } from "./dataSourcePaging";

export const walkFolderTree = async ({
  rootId,
  deadline,
  listChildren,
  groupSize,
  concurrency,
}: {
  rootId: string;
  deadline: number;
  listChildren: (parentIds: string[]) => Promise<PagesWithinBudget<string>>;
  groupSize: number;
  concurrency: number;
}): Promise<{ ids: string[]; truncated: boolean }> => {
  const seen = new Set([rootId]);
  const ids = [rootId];
  let frontier = [rootId];
  let truncated = false;

  while (frontier.length) {
    if (Date.now() >= deadline) {
      return { ids, truncated: true };
    }
    const levels = await mapWithConcurrency(chunk(frontier, groupSize), concurrency, listChildren);
    frontier = [];
    for (const level of levels) {
      truncated ||= level.truncated;
      for (const id of level.items) {
        if (!seen.has(id)) {
          seen.add(id);
          ids.push(id);
          frontier.push(id);
        }
      }
    }
  }
  return { ids, truncated };
};

export const chunk = <T>(items: T[], size: number): T[][] =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, index) =>
    items.slice(index * size, index * size + size),
  );
