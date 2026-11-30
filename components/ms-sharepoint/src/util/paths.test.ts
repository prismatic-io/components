import { encodeItemPath, encodePathSegment, odataStringLiteral } from "./paths";

describe("odataStringLiteral", () => {
  test.each([
    ["Invoices", "'Invoices'"],
    ["O'Brien", "'O''Brien'"],
    ["Q1?draft", "'Q1%3Fdraft'"],
    ["a#b", "'a%23b'"],
    ["100%", "'100%25'"],
    ["Q1 report", "'Q1%20report'"],
    ["Q1%3Fdraft", "'Q1%3Fdraft'"],
  ])("quotes and encodes %s", (value, expected) => {
    expect(odataStringLiteral(value)).toBe(expected);
  });
});

describe("encodePathSegment", () => {
  test.each([
    ["Budget 2026.xlsx", "Budget%202026.xlsx"],
    ["a#b?.txt", "a%23b%3F.txt"],
    ["100%.txt", "100%25.txt"],
    ["a/b.txt", "a%2Fb.txt"],
    ["Budget%202026.xlsx", "Budget%202026.xlsx"],
  ])("encodes %s as one segment", (value, expected) => {
    expect(encodePathSegment(value)).toBe(expected);
  });
});

describe("encodeItemPath", () => {
  test.each([
    ["MyFolder/example.txt", "MyFolder/example.txt"],
    ["Project Files", "Project%20Files"],
    ["Q1#2/draft?.docx", "Q1%232/draft%3F.docx"],
    ["Shared%20Docs/report.pdf", "Shared%20Docs/report.pdf"],
    ["/MyFolder/example.txt/", "MyFolder/example.txt"],
    ["MyFolder//example.txt", "MyFolder/example.txt"],
  ])("encodes each segment of %s, keeping the slashes", (value, expected) => {
    expect(encodeItemPath(value)).toBe(expected);
  });
});
