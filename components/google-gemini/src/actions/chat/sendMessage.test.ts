const { chatsCreateMock, sendMessageMock } = vi.hoisted(() => ({
  chatsCreateMock: vi.fn(),
  sendMessageMock: vi.fn(),
}));

vi.mock("../../client", () => ({
  createGeminiClient: vi.fn(() => ({
    chats: { create: chatsCreateMock },
  })),
}));

import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { createGeminiClient } from "../../client";
import { apiKeyConnection } from "../../connections";
import { sendMessageExamplePayload } from "../../examplePayloads/chat";
import { cleanCode, cleanSafetySettings } from "../../util";
import { sendMessage } from "./sendMessage";

const connection = createConnection(apiKeyConnection, { apiKey: "fakeKey" });

const SAFETY_SETTINGS = [
  { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
];
const HISTORY = [
  { role: "user", parts: [{ text: "Hello" }] },
  { role: "model", parts: [{ text: "Hi there!" }] },
];

const baseInputs = {
  connection,
  model: "gemini-2.5-flash",
  prompt: "What is the capital of France?",
  generationConfig: {
    temperature: undefined,
    maxOutputTokens: undefined,
    topK: undefined,
    topP: undefined,
    safetySettings: undefined,
    history: undefined,
  },
  extraParameters: undefined,
};

describe("sendMessage", () => {
  beforeEach(() => {
    chatsCreateMock.mockReset();
    sendMessageMock.mockReset();
    chatsCreateMock.mockReturnValue({ sendMessage: sendMessageMock });
    sendMessageMock.mockResolvedValue(sendMessageExamplePayload.data);
  });

  test("creates the chat with the config and history, sends the prompt and returns the response under data", async () => {
    const { result } = await invoke(sendMessage, {
      ...baseInputs,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1024,
        topK: 40,
        topP: 0.9,
        safetySettings: cleanSafetySettings(JSON.stringify(SAFETY_SETTINGS)),
        history: cleanCode(JSON.stringify(HISTORY)),
      },
      extraParameters: { seed: "7" },
    });

    expect(createGeminiClient).toHaveBeenCalledWith(connection);
    expect(chatsCreateMock).toHaveBeenCalledWith({
      model: "gemini-2.5-flash",
      config: {
        temperature: 0.7,
        maxOutputTokens: 1024,
        topK: 40,
        topP: 0.9,
        safetySettings: SAFETY_SETTINGS,
        seed: "7",
      },
      history: HISTORY,
    });
    expect(sendMessageMock).toHaveBeenCalledWith({
      message: "What is the capital of France?",
    });
    expect(result).toEqual(sendMessageExamplePayload);
  });

  test("leaves the optional config and history unset when omitted", async () => {
    await invoke(sendMessage, baseInputs);

    expect(chatsCreateMock).toHaveBeenCalledWith({
      model: "gemini-2.5-flash",
      config: {
        temperature: undefined,
        maxOutputTokens: undefined,
        topK: undefined,
        topP: undefined,
        safetySettings: undefined,
      },
      history: undefined,
    });
  });

  test("propagates an SDK error", async () => {
    sendMessageMock.mockRejectedValue(new Error("API key not valid."));

    await expect(invoke(sendMessage, baseInputs)).rejects.toThrow(
      "API key not valid.",
    );
  });
});
