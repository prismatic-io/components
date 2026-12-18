import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { updateModelExamplePayload } from "../../examplePayloads";
import { updateModelInputs } from "../../inputs";
import { modelOutputSchema } from "../../outputSchemas";

export const updateModel = action({
  display: {
    description: "Patches specific fields in the specified model.",
    label: "Update Model",
  },
  examplePayload: updateModelExamplePayload,
  inputs: updateModelInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: modelOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    _context,
    {
      connectionInput,
      projectId,
      datasetId,
      modelId,
      modelReference,
      additionalFields = {},
    },
  ) => {
    const client = createClient(connectionInput);
    const { data } = await client.models.patch({
      projectId: projectId || undefined,
      datasetId: datasetId || undefined,
      modelId: modelId || undefined,
      requestBody: {
        etag: additionalFields.etag || undefined,
        modelReference: modelReference || undefined,
        creationTime: additionalFields.creationTime || undefined,
        lastModifiedTime: additionalFields.lastModifiedTime || undefined,
        description: additionalFields.description || undefined,
        friendlyName: additionalFields.friendlyName || undefined,
        labels: additionalFields.labels || undefined,
        expirationTime: additionalFields.expirationTime || undefined,
        location: additionalFields.location || undefined,
        encryptionConfiguration:
          additionalFields.encryptionConfiguration || undefined,
        modelType: additionalFields.modelType || undefined,
        trainingRuns: additionalFields.trainingRuns || undefined,
        featureColumns: additionalFields.featureColumns || undefined,
        labelColumns: additionalFields.labelColumns || undefined,
        hparamSearchSpaces: additionalFields.hparamSearchSpaces || undefined,
        defaultTrialId: additionalFields.defaultTrialId || undefined,
        hparamTrials: additionalFields.hparamTrials || undefined,
        optimalTrialIds: additionalFields.optimalTrialIds || undefined,
      },
    });
    return { data } as typeof updateModelExamplePayload;
  },
  examplePerform: async () => updateModelExamplePayload,
});
