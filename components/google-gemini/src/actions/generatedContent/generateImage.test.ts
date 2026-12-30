const { generateContentMock } = vi.hoisted(() => ({
  generateContentMock: vi.fn(),
}));

vi.mock("../../client", () => ({
  createGeminiClient: vi.fn(() => ({
    models: { generateContent: generateContentMock },
  })),
}));

import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { createGeminiClient } from "../../client";
import { apiKeyConnection } from "../../connections";
import { generateImageExamplePayload } from "../../examplePayloads/generatedContent";
import { cleanImagePromptLanguage } from "../../util";
import { generateImage } from "./generateImage";

const connection = createConnection(apiKeyConnection, { apiKey: "fakeKey" });

const [exampleImage] = generateImageExamplePayload.data.generatedImages;

const imageResponse = {
  candidates: [
    {
      finishReason: "STOP",
      content: {
        parts: [
          {
            inlineData: {
              data: exampleImage.image?.imageBytes,
              mimeType: exampleImage.image?.mimeType,
            },
          },
        ],
      },
    },
  ],
};

const baseInputs = {
  connection,
  model: "gemini-2.5-flash-image",
  prompt: "A lighthouse at dawn",
  imageSettings: {
    numberOfImages: undefined,
    language: undefined,
    aspectRatio: undefined,
  },
  extraParameters: undefined,
};

describe("generateImage", () => {
  beforeEach(() => {
    generateContentMock.mockReset();
    generateContentMock.mockResolvedValue(imageResponse);
  });

  test("requests one image and returns it under generatedImages", async () => {
    const { result } = await invoke(generateImage, baseInputs);

    expect(createGeminiClient).toHaveBeenCalledWith(connection);
    expect(generateContentMock).toHaveBeenCalledTimes(1);
    expect(generateContentMock).toHaveBeenCalledWith({
      model: "gemini-2.5-flash-image",
      contents: "A lighthouse at dawn",
      config: { responseModalities: ["IMAGE"], imageConfig: undefined },
    });
    expect(result).toEqual(generateImageExamplePayload);
  });

  test("sends the aspect ratio and extra parameters, and never the deprecated language", async () => {
    await invoke(generateImage, {
      ...baseInputs,
      imageSettings: {
        numberOfImages: undefined,
        language: cleanImagePromptLanguage("en"),
        aspectRatio: "16:9",
      },
      extraParameters: { seed: 7 },
    });

    const [params] = generateContentMock.mock.calls[0];
    expect(params.config).toStrictEqual({
      responseModalities: ["IMAGE"],
      imageConfig: { aspectRatio: "16:9" },
      seed: 7,
    });
  });

  test("makes one request per image and returns them together", async () => {
    const { result } = await invoke(generateImage, {
      ...baseInputs,
      imageSettings: { ...baseInputs.imageSettings, numberOfImages: 3 },
    });

    expect(generateContentMock).toHaveBeenCalledTimes(3);
    expect(result?.data.generatedImages).toEqual([
      exampleImage,
      exampleImage,
      exampleImage,
    ]);
  });

  test("makes at most four requests", async () => {
    await invoke(generateImage, {
      ...baseInputs,
      imageSettings: { ...baseInputs.imageSettings, numberOfImages: 9 },
    });

    expect(generateContentMock).toHaveBeenCalledTimes(4);
  });

  test("makes one request when the count is below one", async () => {
    await invoke(generateImage, {
      ...baseInputs,
      imageSettings: { ...baseInputs.imageSettings, numberOfImages: -2 },
    });

    expect(generateContentMock).toHaveBeenCalledTimes(1);
  });

  test("reports the finish reason when a candidate carries no image", async () => {
    generateContentMock.mockResolvedValue({
      candidates: [{ finishReason: "IMAGE_SAFETY", content: { parts: [] } }],
    });

    const { result } = await invoke(generateImage, baseInputs);

    expect(result?.data.generatedImages).toEqual([
      { raiFilteredReason: "IMAGE_SAFETY" },
    ]);
  });

  test("reports the block reason when the prompt is rejected", async () => {
    generateContentMock.mockResolvedValue({
      promptFeedback: { blockReason: "PROHIBITED_CONTENT" },
    });

    const { result } = await invoke(generateImage, baseInputs);

    expect(result?.data.generatedImages).toEqual([
      { raiFilteredReason: "PROHIBITED_CONTENT" },
    ]);
  });

  test("propagates the error the SDK raises", async () => {
    generateContentMock.mockRejectedValue(new Error("Quota exceeded"));

    await expect(invoke(generateImage, baseInputs)).rejects.toThrow(
      "Quota exceeded",
    );
  });
});
