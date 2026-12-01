import type { Connection } from "@prismatic-io/spectral";
import { invoke } from "@prismatic-io/spectral/testing";
import { vi } from "vitest";
import listDirectory from "./listDirectory";

const { getSftpClient } = vi.hoisted(() => ({ getSftpClient: vi.fn() }));
vi.mock("../../client", () => ({ getSftpClient }));

const connection: Connection = {
  key: "basic",
  configVarKey: "sftp",
  fields: {},
};

const makeSftp = (
  listImpl: (path: string) => { name: string; type: string }[],
) => ({
  list: vi.fn(
    (
      path: string,
      filter?: (entry: { name: string; type: string }) => boolean,
    ) => {
      const entries = listImpl(path);
      return filter ? entries.filter(filter) : entries;
    },
  ),
  end: vi.fn(),
});

const file = (name: string, type = "-") => ({
  name,
  type,
  size: 100,
  modifyTime: 1700000000000,
});

describe("listDirectory", () => {
  test("lists files in a flat directory", async () => {
    const sftp = makeSftp(() => [file("a.txt"), file("b.csv")]);
    getSftpClient.mockResolvedValue(sftp);

    const { result } = await invoke(listDirectory, {
      connection,
      path: "/uploads",
      pattern: "*",
      includeSubdirectories: false,
      includeDirectories: false,
    });

    expect(result.data).toEqual(["a.txt", "b.csv"]);
    expect(sftp.end).toHaveBeenCalled();
  });

  test("filters by glob pattern", async () => {
    const sftp = makeSftp(() => [file("a.txt"), file("b.csv"), file("c.txt")]);
    getSftpClient.mockResolvedValue(sftp);

    const { result } = await invoke(listDirectory, {
      connection,
      path: "/uploads",
      pattern: "*.txt",
      includeSubdirectories: false,
      includeDirectories: false,
    });

    expect(result.data).toEqual(["a.txt", "c.txt"]);
  });

  test("excludes directories by default", async () => {
    const sftp = makeSftp(() => [file("a.txt"), file("subdir", "d")]);
    getSftpClient.mockResolvedValue(sftp);

    const { result } = await invoke(listDirectory, {
      connection,
      path: "/uploads",
      pattern: "*",
      includeSubdirectories: false,
      includeDirectories: false,
    });

    expect(result.data).toEqual(["a.txt"]);
  });

  test("includes directories when toggled on", async () => {
    const sftp = makeSftp(() => [file("a.txt"), file("subdir", "d")]);
    getSftpClient.mockResolvedValue(sftp);

    const { result } = await invoke(listDirectory, {
      connection,
      path: "/uploads",
      pattern: "*",
      includeSubdirectories: false,
      includeDirectories: true,
    });

    expect(result.data).toEqual(["a.txt", "subdir"]);
  });

  test("recurses into subdirectories", async () => {
    const sftp = makeSftp((currentPath: string) => {
      if (currentPath === "/uploads") return [file("a.txt"), file("sub", "d")];
      if (currentPath === "/uploads/sub") return [file("b.txt")];
      return [];
    });
    getSftpClient.mockResolvedValue(sftp);

    const { result } = await invoke(listDirectory, {
      connection,
      path: "/uploads",
      pattern: "*",
      includeSubdirectories: true,
      includeDirectories: false,
    });

    expect(result.data).toEqual(["/uploads/a.txt", "/uploads/sub/b.txt"]);
  });

  test("recurses and includes directories when both toggled", async () => {
    const sftp = makeSftp((currentPath: string) => {
      if (currentPath === "/uploads") return [file("a.txt"), file("sub", "d")];
      if (currentPath === "/uploads/sub") return [file("b.txt")];
      return [];
    });
    getSftpClient.mockResolvedValue(sftp);

    const { result } = await invoke(listDirectory, {
      connection,
      path: "/uploads",
      pattern: "*",
      includeSubdirectories: true,
      includeDirectories: true,
    });

    expect(result.data).toEqual([
      "/uploads/a.txt",
      "/uploads/sub",
      "/uploads/sub/b.txt",
    ]);
  });
});
