import {
  createConnection,
  invokeDataSource,
} from "@prismatic-io/spectral/dist/testing";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { apiKey } from "../connections";

vi.mock("../client", () => ({
  createClient: vi.fn(),
}));

import { createClient } from "../client";
import { selectModel } from "./selectModel";

const conn = createConnection(apiKey, {
  apiKey: "test-key",
  organization: "test-org",
  isOpenAIKey: "true",
  apiVersion: "",
});

describe("selectModel", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("returns sorted model list as Element[]", async () => {
    const mockModels = {
      data: [
        {
          id: "gpt-4o",
          object: "model",
          created: 1715367049,
          owned_by: "system",
        },
        {
          id: "gpt-4o-mini",
          object: "model",
          created: 1721172741,
          owned_by: "system",
        },
        {
          id: "dall-e-3",
          object: "model",
          created: 1698785189,
          owned_by: "system",
        },
      ],
    };
    const mockList = vi.fn().mockResolvedValue(mockModels);
    (createClient as ReturnType<typeof vi.fn>).mockReturnValue({
      models: { list: mockList },
    });

    const result = await invokeDataSource(selectModel, {
      connection: conn,
    });

    expect(result.result).toEqual([
      { label: "dall-e-3", key: "dall-e-3" },
      { label: "gpt-4o", key: "gpt-4o" },
      { label: "gpt-4o-mini", key: "gpt-4o-mini" },
    ]);
  });

  test("returns empty array when no models", async () => {
    const mockList = vi.fn().mockResolvedValue({ data: [] });
    (createClient as ReturnType<typeof vi.fn>).mockReturnValue({
      models: { list: mockList },
    });

    const result = await invokeDataSource(selectModel, {
      connection: conn,
    });

    expect(result.result).toEqual([]);
  });
});
