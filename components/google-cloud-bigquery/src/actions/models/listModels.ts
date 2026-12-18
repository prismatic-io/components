import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listModelsExamplePayload } from "../../examplePayloads";
import { listModelsInputs } from "../../inputs";
import { listModelsOutputSchema } from "../../outputSchemas";
import { paginateResults } from "../../util/pagination";

export const listModels = action({
  display: {
    description: "Lists all models in the specified dataset.",
    label: "List Models",
  },
  examplePayload: listModelsExamplePayload,
  inputs: listModelsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listModelsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    _context,
    { connectionInput, projectId, datasetId, pagination = {}, fetchAll },
  ) => {
    const client = createClient(connectionInput);
    return await paginateResults(
      (params) => client.models.list(params),
      {
        projectId: projectId || undefined,
        datasetId: datasetId || undefined,
        maxResults: pagination.maxResults || undefined,
        pageToken: pagination.pageToken || undefined,
      },
      fetchAll,
      "models",
    );
  },
  examplePerform: async () => listModelsExamplePayload,
});
