import { dataSource, type Element } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { tablesNamesInputs } from "../inputs";

export const tablesNames = dataSource({
  display: {
    label: "Select Table",
    description: "A picklist of tables in the specified dataset.",
  },
  inputs: tablesNamesInputs,
  perform: async (_context, { connection, projectId, datasetId }) => {
    const client = createClient(connection);
    const { data } = await client.tables.list({
      projectId: projectId || undefined,
      datasetId: datasetId || undefined,
    });
    if (data.tables) {
      const result = data.tables
        ?.map<Element>((table) => ({
          label:
            table?.friendlyName || table?.tableReference?.tableId || table.id,
          key: table.tableReference?.tableId || table.id?.toString() || "",
        }))
        .sort((a, b) => ((a.label ?? "") < (b.label ?? "") ? -1 : 1));
      return { result };
    }
    return Promise.resolve({ result: [] });
  },
  dataSourceType: "picklist",
  examplePayload: {
    result: [
      { label: "customers", key: "customers" },
      { label: "orders", key: "orders" },
    ],
  },
});
