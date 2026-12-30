const { modelsMock } = vi.hoisted(() => ({
  modelsMock: { get: vi.fn(), list: vi.fn() },
}));

vi.mock("../../client", () => ({
  createGeminiClient: vi.fn(() => ({ models: modelsMock })),
}));

import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { createGeminiClient } from "../../client";
import { apiKeyConnection } from "../../connections";
import { getModelInfoExamplePayload } from "../../examplePayloads/models";
import { listModels } from "./listModels";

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

const firstModel = getModelInfoExamplePayload.data;
const secondModel = { ...firstModel, name: "models/gemini-2.5-pro" };

describe("listModels", () => {
  beforeEach(() => {
    modelsMock.list.mockReset();
  });

  test("sends the page, filter and extra parameters and returns only the first page when fetch all is off", async () => {
    modelsMock.list.mockResolvedValue(pagerOf([[firstModel], [secondModel]]));

    const { result } = await invoke(listModels, {
      connection,
      fetchAll: false,
      pagination: { pageSize: 1, pageToken: "token-1" },
      filter: "gemini",
      extraParameters: { queryBase: "true" },
    });

    expect(createGeminiClient).toHaveBeenCalledWith(connection);
    expect(modelsMock.list).toHaveBeenCalledWith({
      config: {
        pageSize: 1,
        pageToken: "token-1",
        filter: "gemini",
        queryBase: "true",
      },
    });
    expect(result).toEqual({ data: [firstModel] });
  });

  test("follows every page when fetch all is on", async () => {
    modelsMock.list.mockResolvedValue(pagerOf([[firstModel], [secondModel]]));

    const { result } = await invoke(listModels, {
      connection,
      fetchAll: true,
      pagination: { pageSize: undefined, pageToken: undefined },
      filter: undefined,
      extraParameters: undefined,
    });

    expect(result).toEqual({ data: [firstModel, secondModel] });
  });

  test("propagates an SDK error", async () => {
    modelsMock.list.mockRejectedValue(new Error("API key not valid."));

    await expect(
      invoke(listModels, {
        connection,
        fetchAll: false,
        pagination: { pageSize: undefined, pageToken: undefined },
        filter: undefined,
        extraParameters: undefined,
      }),
    ).rejects.toThrow("API key not valid.");
  });
});
