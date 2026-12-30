const { filesMock } = vi.hoisted(() => ({
  filesMock: { list: vi.fn() },
}));

vi.mock("../client", () => ({
  createGeminiClient: vi.fn(() => ({ files: filesMock })),
}));

import {
  createConnection,
  invokeDataSource,
} from "@prismatic-io/spectral/testing";
import { createGeminiClient } from "../client";
import { apiKeyConnection } from "../connections";
import { selectFile } from "./selectFile";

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

describe("selectFile", () => {
  beforeEach(() => {
    filesMock.list.mockReset();
  });

  test("lists every page and returns the files sorted by label", async () => {
    filesMock.list.mockResolvedValue(
      pagerOf([
        [{ name: "files/test-document", displayName: "test-document.pdf" }],
        [{ name: "files/ramp", displayName: "Ramp.png" }],
      ]),
    );

    const { result } = await invokeDataSource(selectFile, { connection });

    expect(createGeminiClient).toHaveBeenCalledWith(connection);
    expect(result).toEqual([
      { label: "Ramp.png", key: "files/ramp" },
      { label: "test-document.pdf", key: "files/test-document" },
    ]);
  });

  test("falls back to the resource name when a file has no display name", async () => {
    filesMock.list.mockResolvedValue(pagerOf([[{ name: "files/unnamed" }]]));

    const { result } = await invokeDataSource(selectFile, { connection });

    expect(result).toEqual([{ label: "files/unnamed", key: "files/unnamed" }]);
  });

  test("returns an empty list when there are no files", async () => {
    filesMock.list.mockResolvedValue(pagerOf([[]]));

    const { result } = await invokeDataSource(selectFile, { connection });

    expect(result).toEqual([]);
  });

  test("propagates an SDK error", async () => {
    filesMock.list.mockRejectedValue(new Error("API key not valid."));

    await expect(invokeDataSource(selectFile, { connection })).rejects.toThrow(
      "API key not valid.",
    );
  });
});
