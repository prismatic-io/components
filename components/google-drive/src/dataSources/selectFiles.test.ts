import { createConnection, invokeDataSource, loggerMock } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { connection as connectionDefinition } from "../connections";
import { selectFiles } from "./selectFiles";

const connection = createConnection(connectionDefinition, {}, { access_token: "test-token" });
const DRIVE = "https://www.googleapis.com";

const params = {
  connection,
  driveId: undefined,
  query: undefined,
  filterFolderId: undefined,
  includeSubfolders: false,
  newestOnly: false,
  pageSize: undefined,
};

describe("selectFiles", () => {
  afterEach(() => {
    nock.cleanAll();
    vi.restoreAllMocks();
  });

  test("maps each file to a key/label pair", async () => {
    nock(DRIVE)
      .get("/drive/v3/files")
      .query(true)
      .reply(200, {
        files: [
          { id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms", name: "Q3 Revenue Report.xlsx" },
          { id: "1a2b3c4d5e6f7g8h9i0jKlMnOpQrStUvWxYz1234", name: "Team Onboarding.pdf" },
        ],
      });

    const { result } = await invokeDataSource(selectFiles, params);

    expect(result).toEqual([
      { key: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms", label: "Q3 Revenue Report.xlsx" },
      { key: "1a2b3c4d5e6f7g8h9i0jKlMnOpQrStUvWxYz1234", label: "Team Onboarding.pdf" },
    ]);
    for (const element of result) {
      expect(element).toHaveProperty("key");
      expect(element).toHaveProperty("label");
    }
  });

  test("returns an empty picklist when the drive holds no files", async () => {
    nock(DRIVE).get("/drive/v3/files").query(true).reply(200, { files: [] });

    const { result } = await invokeDataSource(selectFiles, params);

    expect(result).toEqual([]);
  });

  test("forwards the search query and scopes the request to the chosen drive", async () => {
    let received: Record<string, unknown> = {};
    nock(DRIVE)
      .get("/drive/v3/files")
      .query((actual) => {
        received = actual;
        return true;
      })
      .reply(200, { files: [] });

    await invokeDataSource(selectFiles, {
      ...params,
      driveId: "0AAvGyortvuqEXAMPLE",
      query: "name contains 'report'",
    });

    expect(received.q).toBe("name contains 'report'");
    expect(received.driveId).toBe("0AAvGyortvuqEXAMPLE");
    expect(received.corpora).toBe("drive");
  });

  test("collects files across every page", async () => {
    nock(DRIVE)
      .get("/drive/v3/files")
      .query(true)
      .reply(200, { files: [{ id: "f1", name: "One" }], nextPageToken: "p2" });
    nock(DRIVE)
      .get("/drive/v3/files")
      .query(true)
      .reply(200, { files: [{ id: "f2", name: "Two" }] });

    const { result } = await invokeDataSource(selectFiles, params);

    expect(result).toEqual([
      { key: "f1", label: "One" },
      { key: "f2", label: "Two" },
    ]);
  });

  test("appends the file ID when two files share a name", async () => {
    nock(DRIVE)
      .get("/drive/v3/files")
      .query(true)
      .reply(200, {
        files: [
          { id: "f1", name: "Q3 Revenue Report.xlsx" },
          { id: "f2", name: "Q3 Revenue Report.xlsx" },
          { id: "f3", name: "Team Onboarding.pdf" },
        ],
      });

    const { result } = await invokeDataSource(selectFiles, params);

    expect(result).toEqual([
      { key: "f1", label: "Q3 Revenue Report.xlsx (f1)" },
      { key: "f2", label: "Q3 Revenue Report.xlsx (f2)" },
      { key: "f3", label: "Team Onboarding.pdf" },
    ]);
  });

  test("lists the files alphabetically, ignoring case", async () => {
    nock(DRIVE)
      .get("/drive/v3/files")
      .query(true)
      .reply(200, {
        files: [
          { id: "f1", name: "zebra.txt" },
          { id: "f2", name: "Apple.txt" },
          { id: "f3", name: "banana.txt" },
        ],
      });

    const { result } = await invokeDataSource(selectFiles, params);

    expect(result.map((element) => element.label)).toEqual([
      "Apple.txt",
      "banana.txt",
      "zebra.txt",
    ]);
  });

  test("requests the largest pages, newest first, with only the ID and name", async () => {
    let received: Record<string, unknown> = {};
    nock(DRIVE)
      .get("/drive/v3/files")
      .query((actual) => {
        received = actual;
        return true;
      })
      .reply(200, { files: [] });

    await invokeDataSource(selectFiles, params);

    expect(received.pageSize).toBe("1000");
    expect(received.orderBy).toBe("modifiedTime desc");
    expect(received.fields).toBe("nextPageToken,files(id,name)");
  });

  test("returns the files loaded so far and logs a warning when time runs out", async () => {
    const now = vi.spyOn(Date, "now");
    now.mockReturnValueOnce(0).mockReturnValueOnce(1_000).mockReturnValue(60_000);
    nock(DRIVE)
      .get("/drive/v3/files")
      .query(true)
      .reply(200, { files: [{ id: "f1", name: "Newest.txt" }], nextPageToken: "p2" });
    const logger = loggerMock();

    const { result } = await invokeDataSource(selectFiles, params, { logger });

    expect(result).toEqual([{ key: "f1", label: "Newest.txt" }]);
    expect(logger.warn).toHaveBeenCalledWith(
      expect.stringContaining("stopped early (deadline) after 1 files"),
    );
  });

  test("lists only the files in Folder ID", async () => {
    let received: Record<string, unknown> = {};
    nock(DRIVE)
      .get("/drive/v3/files")
      .query((actual) => {
        received = actual;
        return true;
      })
      .reply(200, { files: [{ id: "f1", name: "In folder.txt" }] });

    const { result } = await invokeDataSource(selectFiles, {
      ...params,
      filterFolderId: "folder1",
    });

    expect(received.q).toBe("'folder1' in parents");
    expect(result).toEqual([{ key: "f1", label: "In folder.txt" }]);
  });

  test("includes files in every subfolder when Include Subfolders is on", async () => {
    const walked: string[] = [];
    let fileQuery = "";
    const children: Record<string, string[]> = { root: ["sub"], sub: ["subsub"], subsub: [] };
    nock(DRIVE).get("/drive/v3/files/root").query(true).reply(200, { driveId: "shared1" });
    nock(DRIVE)
      .get("/drive/v3/files")
      .query((actual) => String(actual.q).startsWith("(mimeType") && actual.driveId === "shared1")
      .times(3)
      .reply((uri) => {
        const q = new URL(uri, DRIVE).searchParams.get("q") ?? "";
        walked.push(q);
        const parent = /'([^']+)' in parents/.exec(q)?.[1] ?? "";
        return [200, { files: children[parent].map((id) => ({ id })) }];
      });
    nock(DRIVE)
      .get("/drive/v3/files")
      .query((actual) => {
        fileQuery = String(actual.q);
        return !fileQuery.startsWith("(mimeType") && actual.driveId === "shared1";
      })
      .reply(200, {
        files: [
          { id: "f2", name: "deep.txt" },
          { id: "f1", name: "Top.txt" },
        ],
      });

    const { result } = await invokeDataSource(selectFiles, {
      ...params,
      filterFolderId: "root",
      includeSubfolders: true,
    });

    expect(walked).toHaveLength(3);
    expect(walked[0]).toContain("'root' in parents");
    expect(walked[1]).toContain("'sub' in parents");
    expect(walked[2]).toContain("'subsub' in parents");
    expect(fileQuery).toBe("('root' in parents or 'sub' in parents or 'subsub' in parents)");
    expect(result).toEqual([
      { key: "f2", label: "deep.txt" },
      { key: "f1", label: "Top.txt" },
    ]);
  });

  test("still lists files when the folder walk runs out of time", async () => {
    const now = vi.spyOn(Date, "now");
    now
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(0)
      .mockReturnValue(30_000);
    let fileQuery = "";
    nock(DRIVE)
      .get("/drive/v3/files")
      .query((actual) => String(actual.q).startsWith("(mimeType"))
      .reply(200, { files: [{ id: "sub" }], nextPageToken: "more" });
    nock(DRIVE)
      .get("/drive/v3/files")
      .query((actual) => {
        fileQuery = String(actual.q);
        return !fileQuery.startsWith("(mimeType");
      })
      .reply(200, { files: [{ id: "f1", name: "Top.txt" }], nextPageToken: "more" });
    const logger = loggerMock();

    const { result } = await invokeDataSource(
      selectFiles,
      { ...params, driveId: "shared1", filterFolderId: "root", includeSubfolders: true },
      { logger },
    );

    expect(fileQuery).toBe("('root' in parents or 'sub' in parents)");
    expect(result).toEqual([{ key: "f1", label: "Top.txt" }]);
    expect(logger.warn).toHaveBeenCalledWith(expect.stringContaining("stopped early"));
  });

  test("loads one page of the newest files when Newest Files Only is on", async () => {
    let received: Record<string, unknown> = {};
    nock(DRIVE)
      .get("/drive/v3/files")
      .query((actual) => {
        received = actual;
        return true;
      })
      .reply(200, { files: [{ id: "f1", name: "Newest.txt" }], nextPageToken: "ignored" });

    const { result } = await invokeDataSource(selectFiles, {
      ...params,
      newestOnly: true,
      pageSize: 5,
    });

    expect(received.pageSize).toBe("5");
    expect(received.orderBy).toBe("modifiedTime desc");
    expect(result).toEqual([{ key: "f1", label: "Newest.txt" }]);
  });

  test("surfaces an API error", async () => {
    nock(DRIVE)
      .get("/drive/v3/files")
      .query(true)
      .reply(403, { error: { message: "forbidden" } });

    await expect(invokeDataSource(selectFiles, params)).rejects.toThrow();
  });
});
