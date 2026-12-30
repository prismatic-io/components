import nock from "nock";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { connection as connectionDefinition } from "../../connections";
import { searchFiles } from "./searchFiles";

const connection = createConnection(connectionDefinition, {}, { access_token: "test-token" });
const DRIVE = "https://www.googleapis.com";

const baseParams = {
  connection,
  driveId: undefined,
  filters: {
    searchQuery: undefined,
    filesContainingSearchQuery: undefined,
    query: undefined,
  },
  folderId: undefined,
  fields: undefined,
  pagination: { pageSize: undefined, pageToken: undefined },
};

describe("searchFiles", () => {
  afterEach(() => nock.cleanAll());

  test("composes folderId, searchQuery and a custom query into a single `q` parameter", async () => {
    const finalQuery =
      "'1xYz2AbC3DeF4GhI5JkL6MnO7PqR8StU' in parents and name contains 'Revenue' and mimeType!='application/vnd.google-apps.folder'";

    nock(DRIVE)
      .get("/drive/v3/files")
      .query((q) => q.q === finalQuery)
      .reply(200, {
        kind: "drive#fileList",
        files: [
          {
            id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
            name: "Q3 Revenue Report.xlsx",
          },
        ],
      });

    const { result } = await invoke(searchFiles, {
      ...baseParams,
      folderId: "1xYz2AbC3DeF4GhI5JkL6MnO7PqR8StU",
      filters: {
        searchQuery: "Revenue",
        filesContainingSearchQuery: true,
        query: "mimeType!='application/vnd.google-apps.folder'",
      },
      fetchAll: false,
    });

    expect((result.data as Record<string, unknown>).files).toEqual([
      {
        id: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
        name: "Q3 Revenue Report.xlsx",
      },
    ]);
  });

  test("throws when no files match the query", async () => {
    nock(DRIVE)
      .get("/drive/v3/files")
      .query(true)
      .reply(200, { kind: "drive#fileList", files: [] });

    await expect(
      invoke(searchFiles, {
        ...baseParams,
        filters: { ...baseParams.filters, searchQuery: "nonexistent" },
        fetchAll: false,
      }),
    ).rejects.toThrow(/No results found/);
  });

  test("throws a TypeError, not the custom error, when the API response omits `files` entirely", async () => {
    nock(DRIVE).get("/drive/v3/files").query(true).reply(200, { kind: "drive#fileList" });

    await expect(
      invoke(searchFiles, {
        ...baseParams,
        filters: { ...baseParams.filters, searchQuery: "nonexistent" },
        fetchAll: false,
      }),
    ).rejects.toThrow(TypeError);
  });

  test("surfaces an API error", async () => {
    nock(DRIVE)
      .get("/drive/v3/files")
      .query(true)
      .reply(500, { error: { message: "Server error" } });

    await expect(
      invoke(searchFiles, {
        ...baseParams,
        filters: { ...baseParams.filters, searchQuery: "Revenue" },
        fetchAll: false,
      }),
    ).rejects.toThrow();
  });

  test("leaves q out when every optional input is omitted", async () => {
    let sentQuery: Record<string, unknown> | undefined;
    nock(DRIVE)
      .get("/drive/v3/files")
      .query((query) => {
        sentQuery = query;
        return true;
      })
      .reply(200, { kind: "drive#fileList", files: [{ id: "1", name: "One" }] });

    await invoke(searchFiles, { ...baseParams, fetchAll: false });

    expect(sentQuery).toEqual({
      includeItemsFromAllDrives: "true",
      supportsAllDrives: "true",
    });
  });

  test("escapes a quote in searchQuery and sends reserved URL characters intact in q", async () => {
    let sentQuery: Record<string, unknown> | undefined;
    nock(DRIVE)
      .get("/drive/v3/files")
      .query((query) => {
        sentQuery = query;
        return true;
      })
      .reply(200, { kind: "drive#fileList", files: [{ id: "1", name: "One" }] });

    await invoke(searchFiles, {
      ...baseParams,
      filters: { ...baseParams.filters, searchQuery: "O'Brien #1?" },
      fetchAll: false,
    });

    expect(sentQuery?.q).toBe("name = 'O\\'Brien #1?'");
  });

  describe("query composition", () => {
    const sentQueryFor = async (
      overrides: Partial<typeof baseParams>,
    ): Promise<Record<string, unknown> | undefined> => {
      let sentQuery: Record<string, unknown> | undefined;
      nock(DRIVE)
        .get("/drive/v3/files")
        .query((query) => {
          sentQuery = query;
          return true;
        })
        .reply(200, { kind: "drive#fileList", files: [{ id: "1", name: "One" }] });

      await invoke(searchFiles, { ...baseParams, ...overrides, fetchAll: false });
      return sentQuery;
    };

    const FOLDER = "folder-1";
    const CUSTOM = "trashed = false";

    test.each([
      ["parent folder only", FOLDER, undefined, undefined, "'folder-1' in parents"],
      ["search query only", undefined, "report", undefined, "name = 'report'"],
      ["custom query only", undefined, undefined, CUSTOM, "trashed = false"],
      [
        "parent folder and search query",
        FOLDER,
        "report",
        undefined,
        "'folder-1' in parents and name = 'report'",
      ],
      [
        "parent folder and custom query",
        FOLDER,
        undefined,
        CUSTOM,
        "'folder-1' in parents and trashed = false",
      ],
      [
        "search query and custom query",
        undefined,
        "report",
        CUSTOM,
        "name = 'report' and trashed = false",
      ],
      [
        "all three parts",
        FOLDER,
        "report",
        CUSTOM,
        "'folder-1' in parents and name = 'report' and trashed = false",
      ],
    ])("%s", async (_name, folderId, searchQuery, query, expected) => {
      const sentQuery = await sentQueryFor({
        folderId,
        filters: { searchQuery, filesContainingSearchQuery: undefined, query },
      });

      expect(sentQuery?.q).toBe(expected);
    });

    test("uses contains when the contains toggle is on", async () => {
      const sentQuery = await sentQueryFor({
        filters: { searchQuery: "report", filesContainingSearchQuery: true, query: undefined },
      });

      expect(sentQuery?.q).toBe("name contains 'report'");
    });

    test("escapes a quote in the parent folder ID inside the joined query", async () => {
      const sentQuery = await sentQueryFor({
        folderId: "fold'er",
        filters: {
          searchQuery: "O'Brien",
          filesContainingSearchQuery: undefined,
          query: undefined,
        },
      });

      expect(sentQuery?.q).toBe("'fold\\'er' in parents and name = 'O\\'Brien'");
    });

    test("keeps a search query of 0", async () => {
      const sentQuery = await sentQueryFor({
        filters: { searchQuery: "0", filesContainingSearchQuery: undefined, query: undefined },
      });

      expect(sentQuery?.q).toBe("name = '0'");
    });

    test("keeps a whitespace-only custom query", async () => {
      const sentQuery = await sentQueryFor({
        filters: { searchQuery: undefined, filesContainingSearchQuery: undefined, query: " " },
      });

      expect(sentQuery?.q).toBe(" ");
    });
  });
});
