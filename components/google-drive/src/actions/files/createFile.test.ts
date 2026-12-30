import nock from "nock";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { connection as connectionDefinition } from "../../connections";
import { createFileInputs } from "../../inputs";
import { createFile } from "./createFile";

const connection = createConnection(connectionDefinition, {}, { access_token: "test-token" });
const DRIVE = "https://www.googleapis.com";

describe("createFile", () => {
  afterEach(() => nock.cleanAll());

  test("creates a file, deriving its MIME type from the file name", async () => {
    nock(DRIVE)
      .post("/upload/drive/v3/files")
      .query(true)
      .reply(200, {
        kind: "drive#file",
        id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
        name: "report.csv",
        mimeType: "text/csv",
        parents: ["1xYz2AbC3DeF4GhI5JkL6MnO7PqR8StU"],
        size: "48213",
        createdTime: "2025-07-14T09:12:44.318Z",
        modifiedTime: "2025-07-14T09:12:44.318Z",
      });

    const { result } = await invoke(createFile, {
      connection,
      folderId: "1xYz2AbC3DeF4GhI5JkL6MnO7PqR8StU",
      fileContent: createFileInputs.fileContent.clean("name,value\na,1"),
      fileName: "report.csv",
      fields: undefined,
    });

    expect(result.data).toMatchObject({
      name: "report.csv",
      mimeType: "text/csv",
    });
  });

  test("sends the parent folder in the file metadata when one is given", async () => {
    nock(DRIVE)
      .post("/upload/drive/v3/files", (body: string) =>
        body.includes('"parents":["parent-folder"]'),
      )
      .query(true)
      .reply(200, { name: "report.csv" });

    const { result } = await invoke(createFile, {
      connection,
      folderId: "parent-folder",
      fileContent: createFileInputs.fileContent.clean("name,value\na,1"),
      fileName: "report.csv",
      fields: undefined,
    });

    expect(result.data).toEqual({ name: "report.csv" });
  });

  test("leaves fields out of the query when it is omitted", async () => {
    nock(DRIVE)
      .post("/upload/drive/v3/files")
      .query({ uploadType: "multipart", supportsAllDrives: "true" })
      .reply(200, { name: "report.csv" });

    const { result } = await invoke(createFile, {
      connection,
      folderId: undefined,
      fileContent: createFileInputs.fileContent.clean("name,value\na,1"),
      fileName: "report.csv",
      fields: undefined,
    });

    expect(result.data).toEqual({ name: "report.csv" });
  });

  test("leaves the parent folder out of the file metadata when it is omitted", async () => {
    nock(DRIVE)
      .post(
        "/upload/drive/v3/files",
        (body: string) => body.includes('"name":"report.csv"') && !body.includes('"parents"'),
      )
      .query(true)
      .reply(200, { name: "report.csv" });

    const { result } = await invoke(createFile, {
      connection,
      folderId: undefined,
      fileContent: createFileInputs.fileContent.clean("name,value\na,1"),
      fileName: "report.csv",
      fields: undefined,
    });

    expect(result.data).toEqual({ name: "report.csv" });
  });

  test("surfaces an API error", async () => {
    nock(DRIVE)
      .post("/upload/drive/v3/files")
      .query(true)
      .reply(400, { error: { message: "Bad request" } });

    await expect(
      invoke(createFile, {
        connection,
        folderId: undefined,
        fileContent: createFileInputs.fileContent.clean("some content"),
        fileName: "report.csv",
        fields: undefined,
      }),
    ).rejects.toThrow();
  });
});

describe("createFile upload request shape", () => {
  afterEach(() => nock.cleanAll());

  test("uploads the metadata and the content as one authorized multipart/related body", async () => {
    let received = "";
    const scope = nock(DRIVE)
      .post("/upload/drive/v3/files", (body: string) => {
        received = body;
        return true;
      })
      .query({ uploadType: "multipart", supportsAllDrives: "true" })
      .matchHeader("authorization", "Bearer test-token")
      .matchHeader("content-type", /^multipart\/related; boundary=/)
      .reply(200, { id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms", name: "report.csv" });

    const { result } = await invoke(createFile, {
      connection,
      folderId: "parent-folder",
      fileContent: createFileInputs.fileContent.clean("name,value\na,1"),
      fileName: "report.csv",
      fields: undefined,
    });

    expect(scope.isDone()).toBe(true);
    expect(received).toMatch(
      /content-type: application\/json\r\n\r\n\{"name":"report.csv","parents":\["parent-folder"\],"mimeType":"text\/csv"\}\r\n/i,
    );
    expect(received).toMatch(/content-type: text\/csv\r\n\r\nname,value\na,1\r\n--/i);
    expect(result.data).toEqual({
      id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
      name: "report.csv",
    });
  });
});
