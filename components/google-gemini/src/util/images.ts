import type { Candidate, GenerateContentResponse } from "@google/genai";
import { util } from "@prismatic-io/spectral";
import type { GeneratedImage } from "../types";

const toCandidateImages = (candidate: Candidate): GeneratedImage[] => {
  const parts = candidate.content?.parts || [];
  const images = parts.flatMap(({ inlineData }) =>
    inlineData
      ? [
          {
            image: {
              imageBytes: util.types.toString(inlineData.data),
              mimeType: util.types.toString(inlineData.mimeType),
            },
          },
        ]
      : [],
  );
  return images.length > 0
    ? images
    : [{ raiFilteredReason: util.types.toString(candidate.finishReason) }];
};

export const toGeneratedImages = (
  response: GenerateContentResponse,
): GeneratedImage[] => {
  const candidates = response.candidates || [];
  return candidates.length > 0
    ? candidates.flatMap(toCandidateImages)
    : [
        {
          raiFilteredReason: util.types.toString(
            response.promptFeedback?.blockReason,
          ),
        },
      ];
};
