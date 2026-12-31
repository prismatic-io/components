import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { apiKey } from "../../connections";
import { createCompletionsExamplePayload } from "../../examplePayloads";

vi.mock("../../client", () => ({
  createClient: vi.fn(),
}));

import { createClient } from "../../client";
import actions from "./createCompletions";

const conn = createConnection(apiKey, {
  apiKey: "test-key",
  organization: "test-org",
  isOpenAIKey: "true",
  apiVersion: "",
});

describe("createCompletions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("happy path returns completion data", async () => {
    const mockCreate = vi
      .fn()
      .mockResolvedValue(createCompletionsExamplePayload.data);
    (createClient as ReturnType<typeof vi.fn>).mockReturnValue({
      chat: { completions: { create: mockCreate } },
    });

    const { result } = await invoke(actions.createCompletions, {
      connection: conn,
      model: "gpt-4o-mini",
      messages: ["How are you today?", "What is Azure OpenAI?"],
    });

    expect(result.data).toEqual(createCompletionsExamplePayload.data);
    expect(mockCreate).toHaveBeenCalledOnce();
  });

  test("error path surfaces the failure", async () => {
    const mockCreate = vi.fn().mockRejectedValue(new Error("API error"));
    (createClient as ReturnType<typeof vi.fn>).mockReturnValue({
      chat: { completions: { create: mockCreate } },
    });

    await expect(
      invoke(actions.createCompletions, {
        connection: conn,
        model: "gpt-4o-mini",
        messages: ["Hello"],
      }),
    ).rejects.toThrow("API error");
  });
});
