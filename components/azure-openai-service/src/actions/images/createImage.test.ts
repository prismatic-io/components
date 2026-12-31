import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { apiKey } from "../../connections";
import { createImageExamplePayload } from "../../examplePayloads";

vi.mock("../../client", () => ({
  createClient: vi.fn(),
}));

import { createClient } from "../../client";
import actions from "./createImage";

const conn = createConnection(apiKey, {
  apiKey: "test-key",
  organization: "test-org",
  isOpenAIKey: "true",
  apiVersion: "",
});

describe("createImage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("happy path returns image data", async () => {
    const mockGenerate = vi
      .fn()
      .mockResolvedValue({ data: createImageExamplePayload.data });
    (createClient as ReturnType<typeof vi.fn>).mockReturnValue({
      images: { generate: mockGenerate },
    });

    const { result } = await invoke(actions.createImage, {
      connection: conn,
      model: "dall-e-3",
      prompt: "A cute baby sea otter",
      numImages: 1,
      imageSize: "1024x1024",
    });

    expect(result.data).toEqual(createImageExamplePayload.data);
    expect(mockGenerate).toHaveBeenCalledOnce();
  });

  test("error path surfaces the failure", async () => {
    const mockGenerate = vi.fn().mockRejectedValue(new Error("API error"));
    (createClient as ReturnType<typeof vi.fn>).mockReturnValue({
      images: { generate: mockGenerate },
    });

    await expect(
      invoke(actions.createImage, {
        connection: conn,
        model: "dall-e-3",
        prompt: "A test prompt",
        numImages: 1,
        imageSize: "1024x1024",
      }),
    ).rejects.toThrow("API error");
  });
});
