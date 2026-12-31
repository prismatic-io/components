import nock from "nock";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { connection as connectionDefinition } from "../../connections";
import { moveFile } from "./moveFile";

const connection = createConnection(connectionDefinition, {}, { access_token: "test-token" });
const DRIVE = "https://www.googleapis.com";

const noFileListFilters = {
  filterFolderId: undefined,
  includeSubfolders: false,
  newestOnly: false,
  pageSize: undefined,
};

describe("moveFile", () => {
  afterEach(() => nock.cleanAll());

  test("moves a file to a new parent folder", async () => {
    nock(DRIVE)
      .get("/drive/v3/files/1a2b3c4d5e6f7g8h9i0j")
      .query(true)
      .reply(200, { parents: ["oldParentId"] });
    nock(DRIVE)
      .patch("/drive/v3/files/1a2b3c4d5e6f7g8h9i0j")
      .query({
        addParents: "1xYz2AbC3DeF4GhI5JkL",
        removeParents: "oldParentId",
        supportsAllDrives: "true",
      })
      .reply(200, { name: "example", description: "example" });

    const { result } = await invoke(moveFile, {
      connection,
      ...noFileListFilters,
      fileId: "1a2b3c4d5e6f7g8h9i0j",
      folderId: "1xYz2AbC3DeF4GhI5JkL",
    });

    expect(result.data).toEqual({ name: "example", description: "example" });
  });

  test("reads the current parents with shared-drive support and removes them on update", async () => {
    nock(DRIVE)
      .get("/drive/v3/files/shared-file")
      .query({ fields: "parents", supportsAllDrives: "true" })
      .reply(200, { parents: ["old-parent-a", "old-parent-b"] });
    nock(DRIVE)
      .patch("/drive/v3/files/shared-file")
      .query({
        addParents: "new-parent",
        removeParents: "old-parent-a,old-parent-b",
        supportsAllDrives: "true",
      })
      .reply(200, { name: "moved" });

    const { result } = await invoke(moveFile, {
      connection,
      ...noFileListFilters,
      fileId: "shared-file",
      folderId: "new-parent",
    });

    expect(result.data).toEqual({ name: "moved" });
  });

  test("moves a file that has no parent folder without sending removeParents", async () => {
    nock(DRIVE)
      .get("/drive/v3/files/orphan-file")
      .query({ fields: "parents", supportsAllDrives: "true" })
      .reply(200, {});
    nock(DRIVE)
      .patch("/drive/v3/files/orphan-file")
      .query({ addParents: "new-parent", supportsAllDrives: "true" })
      .reply(200, { name: "moved" });

    const { result } = await invoke(moveFile, {
      connection,
      ...noFileListFilters,
      fileId: "orphan-file",
      folderId: "new-parent",
    });

    expect(result.data).toEqual({ name: "moved" });
  });

  test("surfaces an API error", async () => {
    nock(DRIVE)
      .get("/drive/v3/files/1a2b3c4d5e6f7g8h9i0j")
      .query(true)
      .reply(404, { error: { message: "File not found" } });

    await expect(
      invoke(moveFile, {
        connection,
        ...noFileListFilters,
        fileId: "1a2b3c4d5e6f7g8h9i0j",
        folderId: "1xYz2AbC3DeF4GhI5JkL",
      }),
    ).rejects.toThrow();
  });
});
