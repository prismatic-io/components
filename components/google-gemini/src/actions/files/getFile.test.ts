const { filesMock } = vi.hoisted(() => ({
  filesMock: {
    get: vi.fn(),
    delete: vi.fn(),
    upload: vi.fn(),
    list: vi.fn(),
  },
}));

vi.mock("../../client", () => ({
  createGeminiClient: vi.fn(() => ({ files: filesMock })),
}));

import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { createGeminiClient } from "../../client";
import { apiKeyConnection } from "../../connections";
import { getFileExamplePayload } from "../../examplePayloads/files";
import { getFile } from "./getFile";

const connection = createConnection(apiKeyConnection, { apiKey: "fakeKey" });

describe("getFile", () => {
  beforeEach(() => {
    filesMock.get.mockReset();
  });

  test("gets the file by name and returns it under data", async () => {
    filesMock.get.mockResolvedValue(getFileExamplePayload.data);

    const { result } = await invoke(getFile, {
      connection,
      fileName: "files/abc123def456",
    });

    expect(createGeminiClient).toHaveBeenCalledWith(connection);
    expect(filesMock.get).toHaveBeenCalledWith({ name: "files/abc123def456" });
    expect(result).toEqual(getFileExamplePayload);
  });

  test("propagates an SDK error", async () => {
    filesMock.get.mockRejectedValue(new Error("File not found."));

    await expect(
      invoke(getFile, { connection, fileName: "files/missing" }),
    ).rejects.toThrow("File not found.");
  });
});
