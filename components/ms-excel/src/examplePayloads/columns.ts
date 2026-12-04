import type { APIResponse } from "../types";

export const getColumnExamplePayload = {
  data: {
    id: "1",
    index: 0,
    name: "Name",
    values: [["Name"], ["Alice"], ["Bob"]],
  },
};

export const listColumnsExamplePayload: { data: APIResponse<unknown> } = {
  data: {
    value: [getColumnExamplePayload.data],
  },
};
