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
import { listFilesExamplePayload } from "../../examplePayloads/files";
import { listFiles } from "./listFiles";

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

const [firstFile, secondFile] = listFilesExamplePayload.data;

describe("listFiles", () => {
  beforeEach(() => {
    filesMock.list.mockReset();
  });

  test("returns only the first page when fetch all is off", async () => {
    filesMock.list.mockResolvedValue(pagerOf([[firstFile], [secondFile]]));

    const { result } = await invoke(listFiles, {
      connection,
      fetchAll: false,
      pagination: { pageSize: 1, pageToken: "token-1" },
    });

    expect(createGeminiClient).toHaveBeenCalledWith(connection);
    expect(filesMock.list).toHaveBeenCalledWith({
      config: { pageSize: 1, pageToken: "token-1" },
    });
    expect(result).toEqual({ data: [firstFile] });
  });

  test("follows every page when fetch all is on", async () => {
    filesMock.list.mockResolvedValue(pagerOf([[firstFile], [secondFile]]));

    const { result } = await invoke(listFiles, {
      connection,
      fetchAll: true,
      pagination: { pageSize: undefined, pageToken: undefined },
    });

    expect(result).toEqual({ data: [firstFile, secondFile] });
  });

  test("returns an empty list when there are no files", async () => {
    filesMock.list.mockResolvedValue(pagerOf([[]]));

    const { result } = await invoke(listFiles, {
      connection,
      fetchAll: true,
      pagination: { pageSize: undefined, pageToken: undefined },
    });

    expect(result).toEqual({ data: [] });
  });

  test("propagates an SDK error", async () => {
    filesMock.list.mockRejectedValue(new Error("API key not valid."));

    await expect(
      invoke(listFiles, {
        connection,
        fetchAll: false,
        pagination: { pageSize: undefined, pageToken: undefined },
      }),
    ).rejects.toThrow("API key not valid.");
  });
});
