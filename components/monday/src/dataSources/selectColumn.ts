import { dataSource, type Element } from "@prismatic-io/spectral";
import { getMondayClient } from "../client";
import { selectColumnExamplePayload } from "../examplePayloads";
import { selectColumnInputs } from "../inputs";
import ListBoardColumnsQuery from "../queries/listBoardColumns.gql";
import type { ListBoardColumnsResponse } from "../types";

export const selectColumn = dataSource({
  display: {
    label: "Select Column",
    description: "Select a column from the board's columns.",
  },
  inputs: selectColumnInputs,
  examplePayload: selectColumnExamplePayload,
  perform: async (_context, { connection, boardId }) => {
    const client = getMondayClient(connection, false);

    const data = await client.request<ListBoardColumnsResponse>(
      ListBoardColumnsQuery,
      { ids: [boardId.toString()] },
    );

    const columns = data.boards?.[0]?.columns ?? [];

    const result = columns
      .map<Element>((column) => ({
        label: `${column.title} (${column.type})`,
        key: column.id.toString(),
      }))
      .sort((a, b) => (a.label ?? "").localeCompare(b.label ?? ""));

    return { result };
  },
  dataSourceType: "picklist",
});
