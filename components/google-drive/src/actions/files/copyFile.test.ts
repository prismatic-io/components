import nock from "nock";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { connection as connectionDefinition } from "../../connections";
import { copyFile } from "./copyFile";

const connection = createConnection(connectionDefinition, {}, { access_token: "test-token" });
const DRIVE = "https://www.googleapis.com";

const noFileListFilters = {
  filterFolderId: undefined,
  includeSubfolders: false,
  newestOnly: false,
  pageSize: undefined,
};

describe("copyFile", () => {
  afterEach(() => nock.cleanAll());

  test("copies a file, returning the new copy's name", async () => {
    nock(DRIVE)
      .post("/drive/v3/files/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/copy")
      .query(true)
      .reply(200, { name: "Q3 Revenue Report (copy).xlsx", description: "example" });

    const { result } = await invoke(copyFile, {
      connection,
      ...noFileListFilters,
      fileId: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
      fileName: "Q3 Revenue Report (copy).xlsx",
      folderId: "1xYz2AbC3DeF4GhI5JkL6MnO7PqR8StU",
    });

    expect(result.data).toEqual({
      name: "Q3 Revenue Report (copy).xlsx",
      description: "example",
    });
  });

  test("sends the name and parent folder when both are given", async () => {
    nock(DRIVE)
      .post("/drive/v3/files/source-file/copy", {
        name: "copy.xlsx",
        parents: ["target-folder"],
      })
      .query({ supportsAllDrives: "true" })
      .reply(200, { name: "copy.xlsx" });

    const { result } = await invoke(copyFile, {
      connection,
      ...noFileListFilters,
      fileId: "source-file",
      fileName: "copy.xlsx",
      folderId: "target-folder",
    });

    expect(result.data).toEqual({ name: "copy.xlsx" });
  });

  test("leaves the name and parent folder out of the body when they are omitted", async () => {
    nock(DRIVE)
      .post("/drive/v3/files/source-file/copy", {})
      .query({ supportsAllDrives: "true" })
      .reply(200, { name: "source.xlsx" });

    const { result } = await invoke(copyFile, {
      connection,
      ...noFileListFilters,
      fileId: "source-file",
      fileName: undefined,
      folderId: undefined,
    });

    expect(result.data).toEqual({ name: "source.xlsx" });
  });

  test("surfaces an API error", async () => {
    nock(DRIVE)
      .post("/drive/v3/files/missing-file/copy")
      .query(true)
      .reply(404, { error: { message: "File not found" } });

    await expect(
      invoke(copyFile, {
        connection,
        ...noFileListFilters,
        fileId: "missing-file",
        fileName: "copy.xlsx",
        folderId: "target-folder",
      }),
    ).rejects.toThrow();
  });
});
