import type { SortableByName } from "../types";

export const sortByName = (a: SortableByName, b: SortableByName): number => {
  if (a.name && b.name) {
    return a.name.localeCompare(b.name);
  }
  return 0;
};
