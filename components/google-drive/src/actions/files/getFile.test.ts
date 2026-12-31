import nock from "nock";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { connection as connectionDefinition } from "../../connections";
import { getFile } from "./getFile";

const connection = createConnection(connectionDefinition, {}, { access_token: "test-token" });
const DRIVE = "https://www.googleapis.com";

const noFileListFilters = {
  filterFolderId: undefined,
  includeSubfolders: false,
  newestOnly: false,
  pageSize: undefined,
};

describe("getFile", () => {
  afterEach(() => nock.cleanAll());

  test("downloads a small binary file via chunked media requests", async () => {
    nock(DRIVE)
      .get("/drive/v3/files/abc")
      .query(true)
      .reply(200, { mimeType: "text/plain", size: "5", name: "a.txt" });
    nock(DRIVE).get("/drive/v3/files/abc").query(true).reply(200, "hello");

    const { result } = await invoke(getFile, {
      connection,
      ...noFileListFilters,
      fileId: "abc",
      exportType: undefined,
    });

    expect(result.contentType).toBe("text/plain");
    expect(Buffer.from(result.data as Uint8Array).toString()).toBe("hello");
  });

  test("downloads the content with shared-drive support", async () => {
    nock(DRIVE)
      .get("/drive/v3/files/shared-file")
      .query({ fields: "mimeType,exportLinks,size,name", supportsAllDrives: "true" })
      .reply(200, { mimeType: "text/plain", size: "5", name: "a.txt" });
    nock(DRIVE)
      .get("/drive/v3/files/shared-file")
      .query({ alt: "media", supportsAllDrives: "true" })
      .reply(200, "hello");

    const { result } = await invoke(getFile, {
      connection,
      ...noFileListFilters,
      fileId: "shared-file",
      exportType: undefined,
    });

    expect(Buffer.from(result.data as Uint8Array).toString()).toBe("hello");
  });

  test("returns an empty buffer with no error when metadata reports no size", async () => {
    nock(DRIVE)
      .get("/drive/v3/files/empty")
      .query(true)
      .reply(200, { mimeType: "text/plain", name: "empty.txt" });

    const { result } = await invoke(getFile, {
      connection,
      ...noFileListFilters,
      fileId: "empty",
      exportType: undefined,
    });

    expect(result.contentType).toBe("text/plain");
    expect(Buffer.from(result.data as Uint8Array).length).toBe(0);
  });

  test("throws when the file is a folder", async () => {
    nock(DRIVE)
      .get("/drive/v3/files/folder-id")
      .query(true)
      .reply(200, { mimeType: "application/vnd.google-apps.folder", name: "My Folder" });

    await expect(
      invoke(getFile, {
        connection,
        ...noFileListFilters,
        fileId: "folder-id",
        exportType: undefined,
      }),
    ).rejects.toThrow("Cannot download a folder.");
  });

  test("throws when the file requires an export type but none is provided", async () => {
    nock(DRIVE)
      .get("/drive/v3/files/doc-id")
      .query(true)
      .reply(200, {
        mimeType: "application/vnd.google-apps.document",
        name: "My Doc",
        exportLinks: {
          "application/pdf": "https://docs.google.com/document/export?id=doc-id&exportFormat=pdf",
        },
      });

    await expect(
      invoke(getFile, {
        connection,
        ...noFileListFilters,
        fileId: "doc-id",
        exportType: undefined,
      }),
    ).rejects.toThrow("Export Type must be specified to export this file.");
  });

  test("exports a file when an export type is provided", async () => {
    nock(DRIVE)
      .get("/drive/v3/files/doc-id")
      .query(true)
      .reply(200, {
        mimeType: "application/vnd.google-apps.document",
        name: "My Doc",
        exportLinks: {
          "application/pdf": "https://docs.google.com/document/export?id=doc-id&exportFormat=pdf",
        },
      });
    nock(DRIVE).get("/drive/v3/files/doc-id/export").query(true).reply(200, "%PDF-1.4 fake bytes");

    const { result } = await invoke(getFile, {
      connection,
      ...noFileListFilters,
      fileId: "doc-id",
      exportType: "application/pdf",
    });

    expect(result.contentType).toBe("application/pdf");
    expect(Buffer.from(result.data as Uint8Array).toString()).toBe("%PDF-1.4 fake bytes");
  });

  test("surfaces an API error from the metadata lookup", async () => {
    nock(DRIVE)
      .get("/drive/v3/files/missing-file")
      .query(true)
      .reply(404, { error: { message: "File not found" } });

    await expect(
      invoke(getFile, {
        connection,
        ...noFileListFilters,
        fileId: "missing-file",
        exportType: undefined,
      }),
    ).rejects.toThrow();
  });
});

describe("getFile request shape and stream handling", () => {
  const CHUNK_SIZE = 10 * 1024 * 1024;
  const BINARY_BYTES = Buffer.from([0x00, 0xff, 0x80, 0x0a, 0x0d, 0xc3, 0x28, 0x7f]);

  afterEach(() => nock.cleanAll());

  test("requests the content as one authorized byte range and returns it as a Buffer", async () => {
    nock(DRIVE)
      .get("/drive/v3/files/abc")
      .query({ fields: "mimeType,exportLinks,size,name", supportsAllDrives: "true" })
      .matchHeader("authorization", "Bearer test-token")
      .reply(200, { mimeType: "application/octet-stream", size: "8", name: "a.bin" });
    const download = nock(DRIVE)
      .get("/drive/v3/files/abc")
      .query({ alt: "media", supportsAllDrives: "true" })
      .matchHeader("authorization", "Bearer test-token")
      .matchHeader("range", "bytes=0-7")
      .reply(206, BINARY_BYTES, { "Content-Type": "application/octet-stream" });

    const { result } = await invoke(getFile, {
      connection,
      ...noFileListFilters,
      fileId: "abc",
      exportType: undefined,
    });

    expect(download.isDone()).toBe(true);
    expect(Buffer.isBuffer(result.data)).toBe(true);
    expect(result.data).toEqual(BINARY_BYTES);
    expect(result.contentType).toBe("application/octet-stream");
  });

  test("does not parse a JSON file's content: the bytes come back untouched", async () => {
    const jsonBytes = Buffer.from('{"a": 1,  "b": [true, null]}\n');
    nock(DRIVE)
      .get("/drive/v3/files/json-file")
      .query({ fields: "mimeType,exportLinks,size,name", supportsAllDrives: "true" })
      .reply(200, { mimeType: "application/json", size: `${jsonBytes.length}`, name: "a.json" });
    nock(DRIVE)
      .get("/drive/v3/files/json-file")
      .query({ alt: "media", supportsAllDrives: "true" })
      .reply(206, jsonBytes, { "Content-Type": "application/json" });

    const { result } = await invoke(getFile, {
      connection,
      ...noFileListFilters,
      fileId: "json-file",
      exportType: undefined,
    });

    expect(Buffer.isBuffer(result.data)).toBe(true);
    expect(result.data).toEqual(jsonBytes);
  });

  test("splits a file larger than one chunk into consecutive ranges and reassembles them in order", async () => {
    const content = Buffer.alloc(CHUNK_SIZE + 3, BINARY_BYTES.subarray(0, 7));
    nock(DRIVE)
      .get("/drive/v3/files/big")
      .query({ fields: "mimeType,exportLinks,size,name", supportsAllDrives: "true" })
      .reply(200, {
        mimeType: "application/octet-stream",
        size: `${content.length}`,
        name: "big.bin",
      });
    const firstChunk = nock(DRIVE)
      .get("/drive/v3/files/big")
      .query({ alt: "media", supportsAllDrives: "true" })
      .matchHeader("range", `bytes=0-${CHUNK_SIZE - 1}`)
      .delay(100)
      .reply(206, content.subarray(0, CHUNK_SIZE));
    const lastChunk = nock(DRIVE)
      .get("/drive/v3/files/big")
      .query({ alt: "media", supportsAllDrives: "true" })
      .matchHeader("range", `bytes=${CHUNK_SIZE}-${CHUNK_SIZE + 2}`)
      .reply(206, content.subarray(CHUNK_SIZE));

    const { result } = await invoke(getFile, {
      connection,
      ...noFileListFilters,
      fileId: "big",
      exportType: undefined,
    });

    expect(firstChunk.isDone()).toBe(true);
    expect(lastChunk.isDone()).toBe(true);
    expect(Buffer.isBuffer(result.data) && content.equals(result.data)).toBe(true);
  });

  test("exports with the requested MIME type and returns the exported bytes as a Buffer", async () => {
    nock(DRIVE)
      .get("/drive/v3/files/doc-id")
      .query({ fields: "mimeType,exportLinks,size,name", supportsAllDrives: "true" })
      .reply(200, {
        mimeType: "application/vnd.google-apps.document",
        name: "My Doc",
        exportLinks: {
          "application/pdf": "https://docs.google.com/document/export?id=doc-id&exportFormat=pdf",
        },
      });
    const exported = nock(DRIVE)
      .get("/drive/v3/files/doc-id/export")
      .query({ alt: "media", mimeType: "application/pdf" })
      .matchHeader("authorization", "Bearer test-token")
      .reply(200, BINARY_BYTES, { "Content-Type": "application/pdf" });

    const { result } = await invoke(getFile, {
      connection,
      ...noFileListFilters,
      fileId: "doc-id",
      exportType: "application/pdf",
    });

    expect(exported.isDone()).toBe(true);
    expect(Buffer.isBuffer(result.data)).toBe(true);
    expect(result.data).toEqual(BINARY_BYTES);
  });

  test("surfaces the API's message when the metadata lookup is rejected", async () => {
    nock(DRIVE)
      .get("/drive/v3/files/missing-file")
      .query(true)
      .reply(404, {
        error: {
          code: 404,
          message: "File not found: missing-file.",
          errors: [
            { message: "File not found: missing-file.", domain: "global", reason: "notFound" },
          ],
        },
      });

    await expect(
      invoke(getFile, {
        connection,
        ...noFileListFilters,
        fileId: "missing-file",
        exportType: undefined,
      }),
    ).rejects.toThrow("File not found: missing-file.");
  });

  test("rejects when a chunk download is refused", async () => {
    nock(DRIVE)
      .get("/drive/v3/files/abc")
      .query({ fields: "mimeType,exportLinks,size,name", supportsAllDrives: "true" })
      .reply(200, { mimeType: "text/plain", size: "5", name: "a.txt" });
    nock(DRIVE)
      .get("/drive/v3/files/abc")
      .query({ alt: "media", supportsAllDrives: "true" })
      .reply(403, { error: { code: 403, message: "The download quota was exceeded." } });

    await expect(
      invoke(getFile, { connection, ...noFileListFilters, fileId: "abc", exportType: undefined }),
    ).rejects.toThrow();
  });
});
