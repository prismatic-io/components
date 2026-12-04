import {
  isSharePointUrl,
  checkDownloadQueryParam,
  getBaseUrl,
  getDriveOrSiteBaseUrl,
  getPathUrl,
  isExcelWorkbook,
  mapModel,
  mapModelArray,
} from "./api";
import type { DriveItem } from "../types";

describe("isSharePointUrl", () => {
  test("returns true for a SharePoint URL", () => {
    expect(isSharePointUrl("https://myorg.sharepoint.com/sites/team")).toBe(
      true,
    );
  });

  test("returns false for a non-SharePoint URL", () => {
    expect(isSharePointUrl("https://example.com/file.xlsx")).toBe(false);
  });
});

describe("checkDownloadQueryParam", () => {
  test("adds download=1 when missing", () => {
    const url = "https://myorg.sharepoint.com/file.xlsx";
    expect(checkDownloadQueryParam(url)).toContain("download=1");
  });

  test("does not duplicate download param", () => {
    const url = "https://myorg.sharepoint.com/file.xlsx?download=1";
    const result = checkDownloadQueryParam(url);
    expect(result.match(/download/g)).toHaveLength(1);
  });
});

describe("getBaseUrl", () => {
  test("returns v1.0 URL when useBeta is false", () => {
    expect(getBaseUrl(false)).toBe("https://graph.microsoft.com/v1.0");
  });

  test("returns beta URL when useBeta is true", () => {
    expect(getBaseUrl(true)).toBe("https://graph.microsoft.com/beta");
  });
});

describe("getDriveOrSiteBaseUrl", () => {
  test("returns OneDrive path", () => {
    expect(getDriveOrSiteBaseUrl("OneDrive", "drive-1", "wb-1")).toBe(
      "/drives/drive-1/items/wb-1/workbook",
    );
  });

  test("returns SharePoint path", () => {
    expect(getDriveOrSiteBaseUrl("SharePoint", "site-1", "wb-1")).toBe(
      "/sites/site-1/drive/items/wb-1/workbook",
    );
  });

  test("throws for unsupported source", () => {
    expect(() => getDriveOrSiteBaseUrl("Other", "id", "wb")).toThrow(
      "Unsupported source Other",
    );
  });
});

describe("getPathUrl", () => {
  test("returns path when path is provided", () => {
    expect(getPathUrl("OneDrive", "/custom/path", "d1", "i1")).toBe(
      "/custom/path",
    );
  });

  test("returns OneDrive root URL when no path and no listOrItemId", () => {
    expect(getPathUrl("OneDrive", undefined, "d1", undefined)).toBe(
      "/drives/d1/root/children",
    );
  });

  test("returns OneDrive item URL when no path but has listOrItemId", () => {
    expect(getPathUrl("OneDrive", undefined, "d1", "item1")).toBe(
      "/drives/d1/items/item1/children",
    );
  });

  test("returns SharePoint root URL", () => {
    expect(getPathUrl("SharePoint", undefined, "s1", undefined)).toBe(
      "/sites/s1/drive/root/children",
    );
  });

  test("returns SharePoint item URL", () => {
    expect(getPathUrl("SharePoint", undefined, "s1", "item1")).toBe(
      "/sites/s1/drive/items/item1/children",
    );
  });

  test("throws for unsupported source", () => {
    expect(() => getPathUrl("Other", undefined, "id", undefined)).toThrow(
      "Unsupported source Other",
    );
  });
});

describe("isExcelWorkbook", () => {
  test("returns true for xlsx MIME type", () => {
    const item: DriveItem = {
      id: "1",
      name: "test.xlsx",
      file: {
        mimeType:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      },
    };
    expect(isExcelWorkbook(item)).toBe(true);
  });

  test("returns true for xls MIME type", () => {
    const item: DriveItem = {
      id: "1",
      name: "test.xls",
      file: { mimeType: "application/vnd.ms-excel" },
    };
    expect(isExcelWorkbook(item)).toBe(true);
  });

  test("returns false for non-Excel MIME type", () => {
    const item: DriveItem = {
      id: "1",
      name: "doc.pdf",
      file: { mimeType: "application/pdf" },
    };
    expect(isExcelWorkbook(item)).toBe(false);
  });

  test("returns false for a folder (no file property)", () => {
    const item: DriveItem = {
      id: "1",
      name: "FolderName",
      folder: { childCount: 3 },
    };
    expect(isExcelWorkbook(item)).toBeFalsy();
  });
});

describe("mapModel", () => {
  test("maps object keys to label/value pairs", () => {
    expect(
      mapModel({ OneDrive: "OneDrive", SharePoint: "SharePoint" }),
    ).toEqual([
      { label: "OneDrive", value: "OneDrive" },
      { label: "SharePoint", value: "SharePoint" },
    ]);
  });
});

describe("mapModelArray", () => {
  test("maps string array to label/value pairs", () => {
    expect(mapModelArray(["A", "B"])).toEqual([
      { label: "A", value: "A" },
      { label: "B", value: "B" },
    ]);
  });
});
