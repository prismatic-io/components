import { buildCopySource } from "./objects";

describe("buildCopySource", () => {
  test("returns bucket/key verbatim when no version ID is provided", () => {
    expect(buildCopySource("source-bucket", "dir/a b+c?.txt")).toBe("source-bucket/dir/a b+c?.txt");
  });

  test("returns bucket/key verbatim when the version ID is undefined", () => {
    expect(buildCopySource("source-bucket", "dir/a b.txt", undefined)).toBe(
      "source-bucket/dir/a b.txt",
    );
  });

  test("encodes the key, keeps path separators, and appends the encoded version ID", () => {
    expect(buildCopySource("source-bucket", "dir/sub/a b+c?.txt", "3/L4k+x")).toBe(
      "source-bucket/dir/sub/a%20b%2Bc%3F.txt?versionId=3%2FL4k%2Bx",
    );
  });

  test("leaves a URL-safe version ID unchanged", () => {
    expect(buildCopySource("source-bucket", "file.txt", "AMn71WZYnWqbvfy0unBOdtaBC.DRiN_r")).toBe(
      "source-bucket/file.txt?versionId=AMn71WZYnWqbvfy0unBOdtaBC.DRiN_r",
    );
  });
});
