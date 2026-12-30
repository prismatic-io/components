import { action, outputSchema } from "@prismatic-io/spectral";
import { createGeminiClient } from "../../client";
import { getModelInfoExamplePayload as examplePayload } from "../../examplePayloads/models";
import { getModelInfoInputs } from "../../inputs/models";
import { getModelInfoOutputSchema } from "../../outputSchemas";

export const getModelInfo = action({
  display: {
    label: "Get Model Info",
    description:
      "Retrieves detailed information about a specific model from the Google Generative AI API.",
  },
  inputs: getModelInfoInputs,
  performSafety: "safe",
  perform: async (context, { connection, modelName }) => {
    const client = createGeminiClient(connection);
    const data = await client.models.get({
      model: modelName,
    });
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getModelInfoOutputSchema,
  }),
  examplePayload,
});
