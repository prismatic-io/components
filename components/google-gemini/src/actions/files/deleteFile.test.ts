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
import { deleteFileExamplePayload } from "../../examplePayloads/files";
import { deleteFile } from "./deleteFile";

const connection = createConnection(apiKeyConnection, { apiKey: "fakeKey" });

describe("deleteFile", () => {
  beforeEach(() => {
    filesMock.delete.mockReset();
  });

  test("deletes the file by name and returns the success message under data", async () => {
    filesMock.delete.mockResolvedValue({});

    const { result } = await invoke(deleteFile, {
      connection,
      fileName: "files/abc123def456",
    });

    expect(createGeminiClient).toHaveBeenCalledWith(connection);
    expect(filesMock.delete).toHaveBeenCalledWith({
      name: "files/abc123def456",
    });
    expect(result).toEqual({ data: "Deleted successfully" });
    expect(result).toEqual(deleteFileExamplePayload);
  });

  test("propagates an SDK error and returns no success message", async () => {
    filesMock.delete.mockRejectedValue(new Error("File not found."));

    await expect(
      invoke(deleteFile, { connection, fileName: "files/missing" }),
    ).rejects.toThrow("File not found.");
  });
});
