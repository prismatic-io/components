import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getDatasetExamplePayload } from "../../examplePayloads";
import { getDatasetInputs } from "../../inputs";
import { datasetOutputSchema } from "../../outputSchemas";

export const getDataset = action({
  display: {
    description: "Returns the dataset specified by datasetID.",
    label: "Get Dataset",
  },
  examplePayload: getDatasetExamplePayload,
  inputs: getDatasetInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: datasetOutputSchema,
  }),
  performSafety: "safe",
  perform: async (_context, { connectionInput, projectId, datasetId }) => {
    const client = createClient(connectionInput);
    const { data } = await client.datasets.get({
      datasetId: datasetId || undefined,
      projectId: projectId || undefined,
    });
    return { data } as typeof getDatasetExamplePayload;
  },
});
