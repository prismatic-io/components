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
import { getModelInfo } from "./getModelInfo";

const connection = createConnection(apiKeyConnection, { apiKey: "fakeKey" });

describe("getModelInfo", () => {
  beforeEach(() => {
    modelsMock.get.mockReset();
  });

  test("gets the model by name and returns it under data", async () => {
    modelsMock.get.mockResolvedValue(getModelInfoExamplePayload.data);

    const { result } = await invoke(getModelInfo, {
      connection,
      modelName: "models/gemini-2.5-flash",
    });

    expect(createGeminiClient).toHaveBeenCalledWith(connection);
    expect(modelsMock.get).toHaveBeenCalledWith({
      model: "models/gemini-2.5-flash",
    });
    expect(result).toEqual(getModelInfoExamplePayload);
  });

  test("propagates an SDK error", async () => {
    modelsMock.get.mockRejectedValue(new Error("Model not found."));

    await expect(
      invoke(getModelInfo, { connection, modelName: "models/missing" }),
    ).rejects.toThrow("Model not found.");
  });
});
