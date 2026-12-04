import type { APIResponse } from "../types";

export const getRowExamplePayload = {
  data: {
    index: 0,
    values: [["Alice", 30, "Portland"]],
  },
};

export const listRowsExamplePayload: { data: APIResponse<unknown> } = {
  data: {
    value: [getRowExamplePayload.data],
  },
};
