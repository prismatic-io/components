import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { deleteTableExamplePayload } from "../../examplePayloads";
import { deleteTableInputs } from "../../inputs";
import { deleteTableOutputSchema } from "../../outputSchemas";

export const deleteTable = action({
  display: {
    description: "Deletes the table specified by table ID from the dataset.",
    label: "Delete Table",
  },
  examplePayload: deleteTableExamplePayload,
  inputs: deleteTableInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteTableOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    _context,
    { connectionInput, datasetId, projectId, tableId },
  ) => {
    const client = createClient(connectionInput);
    await client.tables.delete({
      datasetId,
      projectId,
      tableId,
    });
    return { data: {} };
  },
  examplePerform: async () => deleteTableExamplePayload,
});
