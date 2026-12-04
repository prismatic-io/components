import type { APIResponse } from "../types";

export const getWorksheetExamplePayload = {
  data: {
    id: "{FC034FA8-F8CC-4D24-9C0A-02A81B7792A0}",
    position: 0,
    name: "Sheet1",
    visibility: "Visible",
  },
};

export const listWorksheetsExamplePayload: { data: APIResponse<unknown> } = {
  data: {
    value: [getWorksheetExamplePayload.data],
  },
};
