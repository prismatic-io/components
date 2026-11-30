import { describe, expect, it } from "vitest";
import {
  validatePath,
  validateReadPath,
  validateWritePath,
  validateWritePathOrId,
} from "./paths";

describe("validatePath (Path — save_url only)", () => {
  it.each(["/file.txt", "/deep/nested/path", "/"])("accepts %s", (p) => {
    expect(() => validatePath(p)).not.toThrow();
  });

  it.each([
    "id:abc123",
    "rev:0123456789abcdef",
    "ns:12345/folder",
    "bare-string",
    "",
  ])("rejects %s", (p) => {
    expect(() => validatePath(p)).toThrow(/start with a leading "\/"/);
  });
});

describe("validateReadPath (ReadPath — download, get_temporary_link)", () => {
  it.each([
    "/file.txt",
    "/deep/nested/path",
    "/",
    "id:abc123",
    "id:a",
    "rev:0123456789",
    "rev:abcdef012",
    "ns:12345",
    "ns:12345/subfolder/file.txt",
  ])("accepts %s", (p) => {
    expect(() => validateReadPath(p)).not.toThrow();
  });

  it.each([
    "rev:short",
    "rev:1234",
    "ns:notdigits",
    "bare-string",
    "",
  ])("rejects %s", (p) => {
    expect(() => validateReadPath(p)).toThrow(
      /Dropbox requires a path starting with/,
    );
  });
});

describe("validateWritePathOrId (WritePathOrId — upload, delete, copy, move, lock)", () => {
  it.each([
    "/file.txt",
    "/",
    "id:abc123",
    "id:a",
    "ns:12345",
    "ns:12345/subfolder",
  ])("accepts %s", (p) => {
    expect(() => validateWritePathOrId(p)).not.toThrow();
  });

  it.each(["rev:0123456789", "bare-string", ""])("rejects %s", (p) => {
    expect(() => validateWritePathOrId(p)).toThrow(
      /Dropbox requires a path starting with/,
    );
  });
});

describe("validateWritePath (WritePath — create_folder)", () => {
  it.each([
    "/folder",
    "/",
    "ns:12345",
    "ns:12345/subfolder",
  ])("accepts %s", (p) => {
    expect(() => validateWritePath(p)).not.toThrow();
  });

  it.each([
    "id:abc123",
    "rev:0123456789",
    "bare-string",
    "",
  ])("rejects %s", (p) => {
    expect(() => validateWritePath(p)).toThrow(
      /Dropbox requires a path starting with/,
    );
  });
});
