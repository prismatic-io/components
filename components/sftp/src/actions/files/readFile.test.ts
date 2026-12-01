import type { Connection } from "@prismatic-io/spectral";
import { invoke } from "@prismatic-io/spectral/testing";
import { vi } from "vitest";
import readFile from "./readFile";

const { getSftpClient } = vi.hoisted(() => ({ getSftpClient: vi.fn() }));
vi.mock("../../client", () => ({ getSftpClient }));

const connection: Connection = {
  key: "basic",
  configVarKey: "sftp",
  fields: {},
};

const makeSftp = (data: unknown) => ({
  get: vi.fn().mockResolvedValue(data),
  end: vi.fn(),
});

describe("readFile", () => {
  test("returns file data with mime type from extension", async () => {
    const sftp = makeSftp("csv,data,here");
    getSftpClient.mockResolvedValue(sftp);

    const { result } = await invoke(readFile, {
      connection,
      inputPath: "/uploads/report.csv",
      returnBuffer: false,
    });

    expect(result.data).toBe("csv,data,here");
    expect(result.contentType).toBe("text/csv");
    expect(sftp.get).toHaveBeenCalledWith("/uploads/report.csv");
    expect(sftp.end).toHaveBeenCalled();
  });

  test("returns binary content type when returnBuffer is true", async () => {
    const sftp = makeSftp("text content");
    getSftpClient.mockResolvedValue(sftp);

    const { result } = await invoke(readFile, {
      connection,
      inputPath: "/uploads/report.csv",
      returnBuffer: true,
    });

    expect(result.contentType).toBe("application/octet-stream");
  });

  test("falls back to binary for unknown extension", async () => {
    const sftp = makeSftp("data");
    getSftpClient.mockResolvedValue(sftp);

    const { result } = await invoke(readFile, {
      connection,
      inputPath: "/uploads/file.unknownext",
      returnBuffer: false,
    });

    expect(result.contentType).toBe("application/octet-stream");
  });
});
