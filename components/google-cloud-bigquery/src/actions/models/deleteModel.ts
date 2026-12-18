import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { deleteModelExamplePayload } from "../../examplePayloads";
import { deleteModelInputs } from "../../inputs";
import { deleteModelOutputSchema } from "../../outputSchemas";

export const deleteModel = action({
  display: {
    description: "Deletes the model specified by model ID from the dataset.",
    label: "Delete Model",
  },
  examplePayload: deleteModelExamplePayload,
  inputs: deleteModelInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteModelOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    _context,
    { connectionInput, projectId, datasetId, modelId },
  ) => {
    const client = createClient(connectionInput);
    await client.models.delete({
      datasetId: datasetId || undefined,
      projectId: projectId || undefined,
      modelId: modelId || undefined,
    });
    return { data: {} };
  },
  examplePerform: async () => deleteModelExamplePayload,
});
