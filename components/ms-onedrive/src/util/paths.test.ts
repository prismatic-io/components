import {
  driveRootPath,
  folderChildrenPath,
  odataStringLiteral,
  rootChildrenPath,
  rootItemPath,
  userPath,
} from "./paths";

describe("rootItemPath", () => {
  test.each([
    ["/Reports/Q4-2024.xlsx", "/me/drive/root:/Reports/Q4-2024.xlsx"],
    ["/Q1 report.docx", "/me/drive/root:/Q1%20report.docx"],
    ["/a#b/c?d", "/me/drive/root:/a%23b/c%3Fd"],
    ["/100%", "/me/drive/root:/100%25"],
    ["/O'Brien", "/me/drive/root:/O'Brien"],
    ["/Shared%20Docs/report.pdf", "/me/drive/root:/Shared%20Docs/report.pdf"],
    ["/a%23b", "/me/drive/root:/a%23b"],
  ])("encodes each segment of %s, keeping the slashes", (value, expected) => {
    expect(rootItemPath(value)).toBe(expected);
  });
});

describe("rootChildrenPath", () => {
  test("maps a forward slash to the root children", () => {
    expect(rootChildrenPath("/")).toBe("/me/drive/root/children");
  });

  test("encodes a folder path", () => {
    expect(rootChildrenPath("/a#b")).toBe("/me/drive/root:/a%23b:/children");
  });
});

describe("userPath", () => {
  test("encodes a guest user principal name as one segment", () => {
    expect(userPath("jane_contoso.com#EXT#@tenant.onmicrosoft.com")).toBe(
      "/users/jane_contoso.com%23EXT%23%40tenant.onmicrosoft.com",
    );
  });

  test("keeps a user principal name the caller already encoded", () => {
    expect(userPath("jane_contoso.com%23EXT%23@tenant.onmicrosoft.com")).toBe(
      "/users/jane_contoso.com%23EXT%23%40tenant.onmicrosoft.com",
    );
  });

  test("leaves a GUID unchanged", () => {
    expect(userPath("48d31887-5fad-4d73-a9f5-3c356e68a038")).toBe(
      "/users/48d31887-5fad-4d73-a9f5-3c356e68a038",
    );
  });
});

describe("driveRootPath", () => {
  test("prefixes a plain folder path with the drive root", () => {
    expect(driveRootPath("/Archive")).toBe("/drive/root:/Archive");
  });

  test("keeps a path that already names the drive root", () => {
    expect(driveRootPath("/drive/root:/Archive")).toBe("/drive/root:/Archive");
  });
});

describe("folderChildrenPath", () => {
  test("maps a forward slash to the children of the drive root", () => {
    expect(folderChildrenPath("/")).toBe("/me/drive/root/children");
  });

  test("resolves a folder path against the drive root", () => {
    expect(folderChildrenPath("/Reports/2024")).toBe(
      "/me/drive/root:/Reports/2024:/children",
    );
  });

  test.each([
    "/me/drive/items/01ABC/children",
    "/drive/root:/Docs:/children",
    "/drives/d1/root/children",
    "/sites/s1/drive/root/children",
    "/users/u1/drive/root/children",
    "/groups/g1/drive/root/children",
  ])("passes %s through as a Graph path", (path) => {
    expect(folderChildrenPath(path)).toBe(path);
  });
});

describe("odataStringLiteral", () => {
  test.each([
    ["quarterly", "'quarterly'"],
    ["O'Brien", "'O''Brien'"],
    ["a#b", "'a%23b'"],
    ["a?b", "'a%3Fb'"],
    ["100%", "'100%25'"],
    ["2024/Q1", "'2024%2FQ1'"],
    ["Q1 report", "'Q1%20report'"],
    ["a%20b", "'a%20b'"],
    ["O%27Brien", "'O''Brien'"],
  ])("formats %s as %s", (value, expected) => {
    expect(odataStringLiteral(value)).toBe(expected);
  });
});
