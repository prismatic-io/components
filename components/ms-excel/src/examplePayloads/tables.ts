import type { APIResponse } from "../types";

export const getTableExamplePayload = {
  data: {
    id: "1",
    name: "SalesData",
    showHeaders: true,
    showTotals: false,
    style: "TableStyleMedium9",
  },
};

export const listTablesExamplePayload: { data: APIResponse<unknown> } = {
  data: {
    value: [getTableExamplePayload.data],
  },
};
