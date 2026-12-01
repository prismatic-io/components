import type { Connection } from "@prismatic-io/spectral";
import { invoke } from "@prismatic-io/spectral/testing";
import { vi } from "vitest";
import fastGet from "./fastGet";

const { getSftpClient } = vi.hoisted(() => ({ getSftpClient: vi.fn() }));
vi.mock("../../client", () => ({ getSftpClient }));

const connection: Connection = {
  key: "basic",
  configVarKey: "sftp",
  fields: {},
};

const { readFile } = vi.hoisted(() => ({ readFile: vi.fn() }));
vi.mock("node:fs", async (importOriginal) => {
  const original = await importOriginal<typeof import("node:fs")>();
  return { ...original, promises: { ...original.promises, readFile } };
});

const makeSftp = () => ({
  fastGet: vi.fn().mockResolvedValue(undefined),
  end: vi.fn(),
});

describe("fastGet", () => {
  test("downloads to /tmp and returns binary content type by default", async () => {
    const sftp = makeSftp();
    const fileData = Buffer.from("file content");
    getSftpClient.mockResolvedValue(sftp);
    readFile.mockResolvedValue(fileData);

    const { result } = await invoke(fastGet, {
      connection,
      inputPath: "/remote/report.csv",
      returnBuffer: false,
      detectContentType: false,
    });

    expect(sftp.fastGet).toHaveBeenCalledWith(
      "/remote/report.csv",
      "/tmp/report.csv",
    );
    expect(readFile).toHaveBeenCalledWith("/tmp/report.csv");
    expect(result.data).toBe(fileData);
    expect(result.contentType).toBe("application/octet-stream");
    expect(sftp.end).toHaveBeenCalled();
  });

  test("returns the file's mime type when detectContentType is true", async () => {
    const sftp = makeSftp();
    getSftpClient.mockResolvedValue(sftp);
    readFile.mockResolvedValue(Buffer.from("data"));

    const { result } = await invoke(fastGet, {
      connection,
      inputPath: "/remote/report.csv",
      returnBuffer: false,
      detectContentType: true,
    });

    expect(result.contentType).toBe("text/csv");
  });

  test("returnBuffer overrides detectContentType", async () => {
    const sftp = makeSftp();
    getSftpClient.mockResolvedValue(sftp);
    readFile.mockResolvedValue(Buffer.from("data"));

    const { result } = await invoke(fastGet, {
      connection,
      inputPath: "/remote/report.csv",
      returnBuffer: true,
      detectContentType: true,
    });

    expect(result.contentType).toBe("application/octet-stream");
  });
});
