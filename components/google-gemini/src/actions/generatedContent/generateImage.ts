import { Modality } from "@google/genai";
import { action, outputSchema } from "@prismatic-io/spectral";
import { createGeminiClient } from "../../client";
import { DEFAULT_IMAGE_COUNT, MAX_IMAGE_COUNT } from "../../constants";
import { generateImageExamplePayload as examplePayload } from "../../examplePayloads/generatedContent";
import { generateImageInputs } from "../../inputs/generatedContent";
import { generateImageOutputSchema } from "../../outputSchemas";
import type { GeneratedImage } from "../../types";
import { toGeneratedImages } from "../../util";

export const generateImage = action({
  display: {
    label: "Generate Image",
    description:
      "Generates an image using the Google Generative AI (Gemini) model.",
  },
  inputs: generateImageInputs,
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      connection,
      model,
      prompt,
      imageSettings: { numberOfImages, aspectRatio },
      extraParameters,
    },
  ) => {
    const client = createGeminiClient(connection);
    const imageCount = Math.min(
      Math.max(numberOfImages || DEFAULT_IMAGE_COUNT, DEFAULT_IMAGE_COUNT),
      MAX_IMAGE_COUNT,
    );
    const generatedImages: GeneratedImage[] = [];

    for (let index = 0; index < imageCount; index++) {
      const response = await client.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseModalities: [Modality.IMAGE],
          imageConfig: aspectRatio ? { aspectRatio } : undefined,
          ...extraParameters,
        },
      });
      generatedImages.push(...toGeneratedImages(response));
    }

    return {
      data: { generatedImages },
    };
  },
  examplePerform: async () => examplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: generateImageOutputSchema,
  }),
  examplePayload,
});
