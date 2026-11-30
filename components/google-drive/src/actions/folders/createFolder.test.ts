import nock from "nock";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { connection as connectionDefinition } from "../../connections";
import { createFolder } from "./createFolder";

const connection = createConnection(connectionDefinition, {}, { access_token: "test-token" });
const DRIVE = "https://www.googleapis.com";

describe("createFolder", () => {
  afterEach(() => nock.cleanAll());

  test("creates a folder", async () => {
    nock(DRIVE)
      .post("/drive/v3/files")
      .query(true)
      .reply(200, { name: "Pictures", description: "example" });

    const { result } = await invoke(createFolder, {
      connection,
      folderName: "Pictures",
      parentFolderId: "1xYz2AbC3DeF4GhI5JkL",
    });

    expect(result.data).toEqual({ name: "Pictures", description: "example" });
  });

  test("sends the parent folder when one is given", async () => {
    nock(DRIVE)
      .post("/drive/v3/files", {
        name: "Pictures",
        parents: ["parent-folder"],
        mimeType: "application/vnd.google-apps.folder",
      })
      .query({ supportsAllDrives: "true" })
      .reply(200, { name: "Pictures" });

    const { result } = await invoke(createFolder, {
      connection,
      folderName: "Pictures",
      parentFolderId: "parent-folder",
    });

    expect(result.data).toEqual({ name: "Pictures" });
  });

  test("leaves the parent folder out of the body when it is omitted", async () => {
    nock(DRIVE)
      .post("/drive/v3/files", {
        name: "Pictures",
        mimeType: "application/vnd.google-apps.folder",
      })
      .query({ supportsAllDrives: "true" })
      .reply(200, { name: "Pictures" });

    const { result } = await invoke(createFolder, {
      connection,
      folderName: "Pictures",
      parentFolderId: undefined,
    });

    expect(result.data).toEqual({ name: "Pictures" });
  });

  test("surfaces an API error", async () => {
    nock(DRIVE)
      .post("/drive/v3/files")
      .query(true)
      .reply(400, { error: { message: "Invalid parent" } });

    await expect(
      invoke(createFolder, {
        connection,
        folderName: "Pictures",
        parentFolderId: "invalid",
      }),
    ).rejects.toThrow();
  });
});
