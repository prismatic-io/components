export interface Page<TItem> {
  items: TItem[];
  nextCursor?: string | null;
}

export interface PagesWithinBudget<TItem> {
  items: TItem[];
  truncated: boolean;
  reason?: "deadline" | "maxItems";
}
