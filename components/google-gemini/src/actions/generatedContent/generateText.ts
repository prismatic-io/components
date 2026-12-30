import { action, outputSchema } from "@prismatic-io/spectral";
import { createGeminiClient } from "../../client";
import { generateTextExamplePayload as examplePayload } from "../../examplePayloads/generatedContent";
import { generateTextInputs } from "../../inputs/generatedContent";
import { generateTextOutputSchema } from "../../outputSchemas";

export const generateText = action({
  display: {
    label: "Generate Text",
    description:
      "Sends a prompt to the model and returns a generated text response.",
  },
  inputs: generateTextInputs,
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      connection,
      model,
      prompt,
      generationConfig: {
        temperature,
        maxOutputTokens,
        topK,
        topP,
        safetySettings,
      },
      extraParameters,
    },
  ) => {
    const client = createGeminiClient(connection);
    const data = await client.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature,
        maxOutputTokens,
        topK,
        topP,
        safetySettings,
        ...extraParameters,
      },
    });

    return {
      data,
    };
  },
  examplePerform: async () => examplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: generateTextOutputSchema,
  }),
  examplePayload,
});
