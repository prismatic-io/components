import nock from "nock";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { connection as connectionDefinition } from "../../connections";
import { updateFileInputs } from "../../inputs";
import { updateFile } from "./updateFile";

const connection = createConnection(connectionDefinition, {}, { access_token: "test-token" });
const DRIVE = "https://www.googleapis.com";

const noFileListFilters = {
  filterFolderId: undefined,
  includeSubfolders: false,
  newestOnly: false,
  pageSize: undefined,
};

describe("updateFile", () => {
  afterEach(() => nock.cleanAll());

  test("updates a file's content, deriving its MIME type from the file name", async () => {
    nock(DRIVE)
      .patch("/upload/drive/v3/files/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms")
      .query(true)
      .reply(200, {
        kind: "drive#file",
        id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
        name: "report.csv",
        mimeType: "text/csv",
        parents: ["1xYz2AbC3DeF4GhI5JkL6MnO7PqR8StU"],
        size: "51940",
        createdTime: "2025-07-14T09:12:44.318Z",
        modifiedTime: "2025-08-02T16:41:07.902Z",
      });

    const { result } = await invoke(updateFile, {
      connection,
      ...noFileListFilters,
      fileId: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
      fileContent: updateFileInputs.fileContent.clean("name,value\na,2"),
      fileName: "report.csv",
      fields: undefined,
    });

    expect(result.data).toMatchObject({
      id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
      name: "report.csv",
      mimeType: "text/csv",
    });
  });

  test("leaves fields out of the query when it is omitted", async () => {
    nock(DRIVE)
      .patch("/upload/drive/v3/files/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms")
      .query({ uploadType: "multipart", supportsAllDrives: "true" })
      .reply(200, { name: "report.csv" });

    const { result } = await invoke(updateFile, {
      connection,
      ...noFileListFilters,
      fileId: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
      fileContent: updateFileInputs.fileContent.clean("name,value\na,2"),
      fileName: "report.csv",
      fields: undefined,
    });

    expect(result.data).toEqual({ name: "report.csv" });
  });

  test("leaves the name out of the body when it is omitted, so the file keeps its name", async () => {
    nock(DRIVE)
      .patch(
        "/upload/drive/v3/files/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
        (body: string) => !body.includes('"name"'),
      )
      .query(true)
      .reply(200, { name: "report.csv" });

    const { result } = await invoke(updateFile, {
      connection,
      ...noFileListFilters,
      fileId: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
      fileContent: updateFileInputs.fileContent.clean("name,value\na,2"),
      fileName: undefined,
      fields: undefined,
    });

    expect(result.data).toEqual({ name: "report.csv" });
  });

  test.each([
    ["empty", ""],
    ["omitted", undefined],
    ["null", null],
  ])(
    "updates only the metadata when the file content is %s, so the content is kept",
    async (_label, fileContent) => {
      nock(DRIVE)
        .patch(
          "/drive/v3/files/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
          (body: Record<string, unknown>) => body.name === "renamed.csv",
        )
        .query(true)
        .reply(200, { name: "renamed.csv" });

      const { result } = await invoke(updateFile, {
        connection,
        ...noFileListFilters,
        fileId: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
        fileContent: updateFileInputs.fileContent.clean(fileContent),
        fileName: "renamed.csv",
        fields: undefined,
      });

      expect(result.data).toEqual({ name: "renamed.csv" });
    },
  );

  test("uploads an empty buffer as empty content instead of updating only the metadata", async () => {
    const scope = nock(DRIVE)
      .patch("/upload/drive/v3/files/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms")
      .query({ uploadType: "multipart", supportsAllDrives: "true" })
      .reply(200, { name: "report.csv", size: "0" });

    const { result } = await invoke(updateFile, {
      connection,
      ...noFileListFilters,
      fileId: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
      fileContent: updateFileInputs.fileContent.clean(Buffer.alloc(0)),
      fileName: undefined,
      fields: undefined,
    });

    expect(scope.isDone()).toBe(true);
    expect(result.data).toEqual({ name: "report.csv", size: "0" });
  });

  test("renames without content and leaves the MIME type as it is", async () => {
    nock(DRIVE)
      .patch("/drive/v3/files/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms", {
        name: "report.pdf",
      })
      .query({ supportsAllDrives: "true" })
      .reply(200, { name: "report.pdf", mimeType: "text/csv" });

    const { result } = await invoke(updateFile, {
      connection,
      ...noFileListFilters,
      fileId: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
      fileContent: undefined,
      fileName: "report.pdf",
      fields: undefined,
    });

    expect(result.data).toEqual({ name: "report.pdf", mimeType: "text/csv" });
  });

  test("sends an empty metadata update when every optional input is omitted", async () => {
    nock(DRIVE)
      .patch("/drive/v3/files/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms", {})
      .query({ supportsAllDrives: "true" })
      .reply(200, { name: "report.csv" });

    const { result } = await invoke(updateFile, {
      connection,
      ...noFileListFilters,
      fileId: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
      fileContent: undefined,
      fileName: undefined,
      fields: undefined,
    });

    expect(result.data).toEqual({ name: "report.csv" });
  });

  test("surfaces an API error", async () => {
    nock(DRIVE)
      .patch("/upload/drive/v3/files/missing-file")
      .query(true)
      .reply(404, { error: { message: "File not found" } });

    await expect(
      invoke(updateFile, {
        connection,
        ...noFileListFilters,
        fileId: "missing-file",
        fileContent: updateFileInputs.fileContent.clean("name,value\na,2"),
        fileName: "report.csv",
        fields: undefined,
      }),
    ).rejects.toThrow();
  });
});

describe("updateFile upload request shape", () => {
  afterEach(() => nock.cleanAll());

  test("uploads the new content as one authorized multipart/related body", async () => {
    let received = "";
    const scope = nock(DRIVE)
      .patch(
        "/upload/drive/v3/files/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
        (body: string) => {
          received = body;
          return true;
        },
      )
      .query({ uploadType: "multipart", supportsAllDrives: "true" })
      .matchHeader("authorization", "Bearer test-token")
      .matchHeader("content-type", /^multipart\/related; boundary=/)
      .reply(200, { name: "report.csv" });

    const { result } = await invoke(updateFile, {
      connection,
      ...noFileListFilters,
      fileId: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
      fileContent: updateFileInputs.fileContent.clean("name,value\na,1"),
      fileName: "report.csv",
      fields: undefined,
    });

    expect(scope.isDone()).toBe(true);
    expect(received).toMatch(/content-type: application\/json\r\n\r\n\{[^\r]*"name":"report.csv"/i);
    expect(received).toMatch(/content-type: text\/csv\r\n\r\nname,value\na,1\r\n--/i);
    expect(result.data).toEqual({ name: "report.csv" });
  });
});
