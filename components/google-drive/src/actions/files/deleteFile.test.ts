import nock from "nock";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { connection as connectionDefinition } from "../../connections";
import { deleteFile } from "./deleteFile";

const connection = createConnection(connectionDefinition, {}, { access_token: "test-token" });
const DRIVE = "https://www.googleapis.com";

const noFileListFilters = {
  filterFolderId: undefined,
  includeSubfolders: false,
  newestOnly: false,
  pageSize: undefined,
};

describe("deleteFile", () => {
  afterEach(() => nock.cleanAll());

  test("deletes a file, reaching shared drives and leaving an empty fields out", async () => {
    nock(DRIVE)
      .delete("/drive/v3/files/1a2b3c4d5e6f7g8h9i0j")
      .query({ supportsAllDrives: "true" })
      .reply(200, {});

    const { result } = await invoke(deleteFile, {
      connection,
      ...noFileListFilters,
      fileId: "1a2b3c4d5e6f7g8h9i0j",
      fields: undefined,
    });

    expect(result).toEqual({
      data: {
        success: true,
        id: "1a2b3c4d5e6f7g8h9i0j",
        message: "File deleted successfully.",
      },
    });
  });

  test("surfaces an API error", async () => {
    nock(DRIVE)
      .delete("/drive/v3/files/1a2b3c4d5e6f7g8h9i0j")
      .query(true)
      .reply(404, {
        error: { message: "File not found" },
      });

    await expect(
      invoke(deleteFile, {
        connection,
        ...noFileListFilters,
        fileId: "1a2b3c4d5e6f7g8h9i0j",
        fields: undefined,
      }),
    ).rejects.toThrow();
  });
});
