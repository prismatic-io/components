export interface MondayItem extends Record<string, unknown> {
  id: string;
  name?: string;
  created_at?: string;
  updated_at?: string;
  state?: string;
}

interface ItemsPage {
  cursor: string | null;
  items: MondayItem[];
}

export interface ItemsPageResponse {
  boards?: Array<{
    items_page?: ItemsPage;
  }>;
}

export interface NextItemsPageResponse {
  next_items_page?: ItemsPage;
}
