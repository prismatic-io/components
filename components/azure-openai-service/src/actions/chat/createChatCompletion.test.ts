import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { apiKey } from "../../connections";
import { createChatCompletionExamplePayload } from "../../examplePayloads";

vi.mock("../../client", () => ({
  createClient: vi.fn(),
}));

import { createClient } from "../../client";
import actions from "./createChatCompletion";

const conn = createConnection(apiKey, {
  apiKey: "test-key",
  organization: "test-org",
  isOpenAIKey: "true",
  apiVersion: "",
});

describe("createChatCompletion", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("happy path returns chat completion data", async () => {
    const mockCreate = vi
      .fn()
      .mockResolvedValue(createChatCompletionExamplePayload.data);
    (createClient as ReturnType<typeof vi.fn>).mockReturnValue({
      chat: { completions: { create: mockCreate } },
    });

    const { result } = await invoke(actions.createChatCompletion, {
      connection: conn,
      model: "gpt-4",
      messages: [{ role: "user", content: "Hello" }],
      temperature: 1,
      topP: 1,
      numChoices: 1,
    });

    expect(result.data).toEqual(createChatCompletionExamplePayload.data);
    expect(mockCreate).toHaveBeenCalledOnce();
  });

  test("error path surfaces the failure", async () => {
    const mockCreate = vi.fn().mockRejectedValue(new Error("API error"));
    (createClient as ReturnType<typeof vi.fn>).mockReturnValue({
      chat: { completions: { create: mockCreate } },
    });

    await expect(
      invoke(actions.createChatCompletion, {
        connection: conn,
        model: "gpt-4",
        messages: [{ role: "user", content: "Hello" }],
        temperature: 1,
        topP: 1,
        numChoices: 1,
      }),
    ).rejects.toThrow("API error");
  });
});
