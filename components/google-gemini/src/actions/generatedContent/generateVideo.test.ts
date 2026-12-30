const { generateVideosMock } = vi.hoisted(() => ({
  generateVideosMock: vi.fn(),
}));

vi.mock("../../client", () => ({
  createGeminiClient: vi.fn(() => ({
    models: { generateVideos: generateVideosMock },
  })),
}));

import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { createGeminiClient } from "../../client";
import { apiKeyConnection } from "../../connections";
import { generateVideoExamplePayload } from "../../examplePayloads/generatedContent";
import { cleanVideoResolution } from "../../util";
import { generateVideo } from "./generateVideo";

const connection = createConnection(apiKeyConnection, { apiKey: "fakeKey" });

const baseInputs = {
  connection,
  model: "veo-3.1-generate-001",
  prompt: "A lighthouse at dawn",
  videoSettings: {
    fps: undefined,
    numberOfVideos: undefined,
    personGeneration: undefined,
    resolution: undefined,
    aspectRatio: undefined,
    durationSeconds: undefined,
  },
  extraParameters: undefined,
};

describe("generateVideo", () => {
  beforeEach(() => {
    generateVideosMock.mockReset();
  });

  test("sends the prompt as the source and returns the operation", async () => {
    generateVideosMock.mockResolvedValue(generateVideoExamplePayload.data);

    const { result } = await invoke(generateVideo, {
      ...baseInputs,
      videoSettings: {
        fps: 24,
        numberOfVideos: 1,
        personGeneration: "dont_allow",
        resolution: cleanVideoResolution("1280x720"),
        aspectRatio: "16:9",
        durationSeconds: 8,
      },
      extraParameters: { negativePrompt: "rain" },
    });

    expect(createGeminiClient).toHaveBeenCalledWith(connection);
    expect(generateVideosMock).toHaveBeenCalledTimes(1);
    expect(generateVideosMock).toHaveBeenCalledWith({
      model: "veo-3.1-generate-001",
      source: { prompt: "A lighthouse at dawn" },
      config: {
        fps: 24,
        numberOfVideos: 1,
        personGeneration: "dont_allow",
        resolution: "720p",
        durationSeconds: 8,
        aspectRatio: "16:9",
        negativePrompt: "rain",
      },
    });
    expect(result).toEqual(generateVideoExamplePayload);
  });

  test("never sends the deprecated top-level prompt, image or video arguments", async () => {
    generateVideosMock.mockResolvedValue(generateVideoExamplePayload.data);

    await invoke(generateVideo, baseInputs);

    const [params] = generateVideosMock.mock.calls[0];
    expect(Object.keys(params).sort()).toEqual(["config", "model", "source"]);
    expect(params.source).toStrictEqual({ prompt: "A lighthouse at dawn" });
  });

  test("leaves every optional video setting unset when omitted", async () => {
    generateVideosMock.mockResolvedValue(generateVideoExamplePayload.data);

    await invoke(generateVideo, baseInputs);

    const [params] = generateVideosMock.mock.calls[0];
    expect(params.config).toStrictEqual({
      fps: undefined,
      numberOfVideos: undefined,
      personGeneration: undefined,
      resolution: undefined,
      durationSeconds: undefined,
      aspectRatio: undefined,
    });
  });

  test("propagates an SDK error", async () => {
    generateVideosMock.mockRejectedValue(
      new Error("fps parameter is not supported in Gemini API."),
    );

    await expect(invoke(generateVideo, baseInputs)).rejects.toThrow(
      "fps parameter is not supported in Gemini API.",
    );
  });
});
