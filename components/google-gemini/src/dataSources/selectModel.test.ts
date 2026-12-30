const { modelsMock } = vi.hoisted(() => ({
  modelsMock: { list: vi.fn() },
}));

vi.mock("../client", () => ({
  createGeminiClient: vi.fn(() => ({ models: modelsMock })),
}));

import {
  createConnection,
  invokeDataSource,
} from "@prismatic-io/spectral/testing";
import { createGeminiClient } from "../client";
import { apiKeyConnection } from "../connections";
import { selectModel } from "./selectModel";

const connection = createConnection(apiKeyConnection, { apiKey: "fakeKey" });

const pagerOf = <T>(pages: T[][]) => {
  let index = 0;
  return {
    get page() {
      return pages[index];
    },
    hasNextPage: () => index < pages.length - 1,
    nextPage: async () => {
      index += 1;
      return pages[index];
    },
  };
};

describe("selectModel", () => {
  beforeEach(() => {
    modelsMock.list.mockReset();
  });

  test("lists every page and returns each model name as label and key", async () => {
    modelsMock.list.mockResolvedValue(
      pagerOf([
        [{ name: "models/gemini-2.5-flash" }],
        [{ name: "models/gemini-2.5-pro" }],
      ]),
    );

    const { result } = await invokeDataSource(selectModel, { connection });

    expect(createGeminiClient).toHaveBeenCalledWith(connection);
    expect(modelsMock.list).toHaveBeenCalledWith({ config: {} });
    expect(result).toEqual([
      { label: "models/gemini-2.5-flash", key: "models/gemini-2.5-flash" },
      { label: "models/gemini-2.5-pro", key: "models/gemini-2.5-pro" },
    ]);
  });

  test("propagates an SDK error", async () => {
    modelsMock.list.mockRejectedValue(new Error("API key not valid."));

    await expect(invokeDataSource(selectModel, { connection })).rejects.toThrow(
      "API key not valid.",
    );
  });
});
