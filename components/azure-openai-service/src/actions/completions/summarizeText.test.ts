import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { apiKey } from "../../connections";

vi.mock("../../client", () => ({
  createClient: vi.fn(),
}));

import { createClient } from "../../client";
import actions from "./summarizeText";

const conn = createConnection(apiKey, {
  apiKey: "test-key",
  organization: "test-org",
  isOpenAIKey: "true",
  apiVersion: "",
});

const mockChoices = [
  {
    index: 0,
    message: {
      role: "assistant",
      content: "CERN announced evidence of a new boson particle.",
    },
    finish_reason: "stop",
    logprobs: null,
  },
];

describe("summarizeText", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("happy path returns choices array", async () => {
    const mockCreate = vi.fn().mockResolvedValue({ choices: mockChoices });
    (createClient as ReturnType<typeof vi.fn>).mockReturnValue({
      chat: { completions: { create: mockCreate } },
    });

    const { result } = await invoke(actions.summarizeText, {
      connection: conn,
      model: "gpt-4o-mini",
      textToSummarize: "Some long text to summarize.",
    });

    expect(result.data).toEqual(mockChoices);
    expect(mockCreate).toHaveBeenCalledOnce();
  });

  test("error path surfaces the failure", async () => {
    const mockCreate = vi.fn().mockRejectedValue(new Error("API error"));
    (createClient as ReturnType<typeof vi.fn>).mockReturnValue({
      chat: { completions: { create: mockCreate } },
    });

    await expect(
      invoke(actions.summarizeText, {
        connection: conn,
        model: "gpt-4o-mini",
        textToSummarize: "Some text.",
      }),
    ).rejects.toThrow("API error");
  });
});
