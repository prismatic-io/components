import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getTableExamplePayload } from "../../examplePayloads";
import { getTableInputs } from "../../inputs";
import { tableOutputSchema } from "../../outputSchemas";

export const getTable = action({
  display: {
    description: "Gets the specified table resource by table ID.",
    label: "Get Table",
  },
  examplePayload: getTableExamplePayload,
  inputs: getTableInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: tableOutputSchema,
  }),
  performSafety: "safe",
  perform: async (
    _context,
    { connectionInput, datasetId, projectId, tableId, selectedFields, view },
  ) => {
    const client = createClient(connectionInput);
    const { data } = await client.tables.get({
      datasetId,
      projectId,
      tableId,
      selectedFields: selectedFields || undefined,
      view: view || undefined,
    });
    return { data } as typeof getTableExamplePayload;
  },
});
