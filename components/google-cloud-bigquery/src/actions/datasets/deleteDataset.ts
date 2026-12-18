import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { deleteDatasetExamplePayload } from "../../examplePayloads";
import { deleteDatasetInputs } from "../../inputs";
import { deleteDatasetOutputSchema } from "../../outputSchemas";

export const deleteDataset = action({
  display: {
    description:
      "Deletes the dataset specified by the datasetId value. All tables in the dataset must be deleted first, either manually or by specifying deleteContents. Immediately after deletion, another dataset with the same name can be created.",
    label: "Delete Dataset",
  },
  examplePayload: deleteDatasetExamplePayload,
  inputs: deleteDatasetInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteDatasetOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (_context, { connectionInput, projectId, datasetId }) => {
    const client = createClient(connectionInput);
    await client.datasets.delete({
      datasetId: datasetId || undefined,
      projectId: projectId || undefined,
    });
    return { data: {} };
  },
  examplePerform: async () => deleteDatasetExamplePayload,
});
