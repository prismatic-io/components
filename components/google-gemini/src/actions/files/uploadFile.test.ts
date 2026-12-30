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
import { uploadFileExamplePayload } from "../../examplePayloads/files";
import { uploadFile } from "./uploadFile";

const connection = createConnection(apiKeyConnection, { apiKey: "fakeKey" });

const file = { data: Buffer.from("hello"), contentType: "text/plain" };

describe("uploadFile", () => {
  beforeEach(() => {
    filesMock.upload.mockReset();
    filesMock.upload.mockResolvedValue(uploadFileExamplePayload.data);
  });

  test("uploads the file content with its MIME type, name and display name", async () => {
    const { result } = await invoke(uploadFile, {
      connection,
      file,
      fileName: "files/sample-text",
      displayName: "sample.txt",
    });

    expect(createGeminiClient).toHaveBeenCalledWith(connection);
    const [params] = filesMock.upload.mock.calls[0];
    expect(params.config).toEqual({
      mimeType: "text/plain",
      name: "files/sample-text",
      displayName: "sample.txt",
    });
    expect(params.file).toBeInstanceOf(Blob);
    expect(params.file.type).toBe("text/plain");
    expect(await params.file.text()).toBe("hello");
    expect(result).toEqual(uploadFileExamplePayload);
  });

  test("leaves the display name unset when omitted", async () => {
    await invoke(uploadFile, {
      connection,
      file,
      fileName: "files/sample-text",
      displayName: undefined,
    });

    const [params] = filesMock.upload.mock.calls[0];
    expect(params.config.displayName).toBeUndefined();
  });

  test("propagates an SDK error", async () => {
    filesMock.upload.mockRejectedValue(new Error("Upload failed."));

    await expect(
      invoke(uploadFile, {
        connection,
        file,
        fileName: "files/sample-text",
        displayName: undefined,
      }),
    ).rejects.toThrow("Upload failed.");
  });
});
