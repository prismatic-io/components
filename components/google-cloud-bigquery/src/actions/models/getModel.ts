import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getModelExamplePayload } from "../../examplePayloads";
import { getModelInputs } from "../../inputs";
import { modelOutputSchema } from "../../outputSchemas";

export const getModel = action({
  display: {
    description: "Gets the specified model resource by model ID.",
    label: "Get Model",
  },
  examplePayload: getModelExamplePayload,
  inputs: getModelInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: modelOutputSchema,
  }),
  performSafety: "safe",
  perform: async (
    _context,
    { connectionInput, projectId, datasetId, modelId },
  ) => {
    const client = createClient(connectionInput);
    const { data } = await client.models.get({
      datasetId: datasetId || undefined,
      projectId: projectId || undefined,
      modelId: modelId || undefined,
    });
    return { data } as typeof getModelExamplePayload;
  },
});
