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
import { generateTextExamplePayload } from "../../examplePayloads/generatedContent";
import { cleanSafetySettings } from "../../util";
import { generateText } from "./generateText";

const connection = createConnection(apiKeyConnection, { apiKey: "fakeKey" });

const SAFETY_SETTINGS = [
  { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
];

const baseInputs = {
  connection,
  model: "gemini-2.5-flash",
  prompt: "Write a story about a lighthouse",
  generationConfig: {
    temperature: undefined,
    maxOutputTokens: undefined,
    topK: undefined,
    topP: undefined,
    safetySettings: undefined,
  },
  extraParameters: undefined,
};

describe("generateText", () => {
  beforeEach(() => {
    generateContentMock.mockReset();
    generateContentMock.mockResolvedValue(generateTextExamplePayload.data);
  });

  test("sends the prompt and generation config and returns the response under data", async () => {
    const { result } = await invoke(generateText, {
      ...baseInputs,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1024,
        topK: 40,
        topP: 0.9,
        safetySettings: undefined,
      },
      extraParameters: { seed: "7" },
    });

    expect(createGeminiClient).toHaveBeenCalledWith(connection);
    expect(generateContentMock).toHaveBeenCalledWith({
      model: "gemini-2.5-flash",
      contents: "Write a story about a lighthouse",
      config: {
        temperature: 0.7,
        maxOutputTokens: 1024,
        topK: 40,
        topP: 0.9,
        safetySettings: undefined,
        seed: "7",
      },
    });
    expect(result).toEqual(generateTextExamplePayload);
  });

  test("sends the safety settings when they are filled in", async () => {
    await invoke(generateText, {
      ...baseInputs,
      generationConfig: {
        ...baseInputs.generationConfig,
        safetySettings: cleanSafetySettings(JSON.stringify(SAFETY_SETTINGS)),
      },
    });

    const [params] = generateContentMock.mock.calls[0];
    expect(params.config.safetySettings).toEqual(SAFETY_SETTINGS);
  });

  test("leaves the safety settings unset when the input is blank", async () => {
    await invoke(generateText, {
      ...baseInputs,
      generationConfig: {
        ...baseInputs.generationConfig,
        safetySettings: cleanSafetySettings(""),
      },
    });

    const [params] = generateContentMock.mock.calls[0];
    expect(params.config.safetySettings).toBeUndefined();
  });

  test("lets extra parameters override the safety settings", async () => {
    const override = [
      { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_NONE" },
    ];

    await invoke(generateText, {
      ...baseInputs,
      generationConfig: {
        ...baseInputs.generationConfig,
        safetySettings: cleanSafetySettings(JSON.stringify(SAFETY_SETTINGS)),
      },
      extraParameters: { safetySettings: override },
    });

    const [params] = generateContentMock.mock.calls[0];
    expect(params.config.safetySettings).toEqual(override);
  });

  test("propagates an SDK error", async () => {
    generateContentMock.mockRejectedValue(new Error("API key not valid."));

    await expect(invoke(generateText, baseInputs)).rejects.toThrow(
      "API key not valid.",
    );
  });
});
