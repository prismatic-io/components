import { util } from "@prismatic-io/spectral";
import FormData from "form-data";
import { describe, expect, test } from "vitest";
import { buildRawRequestBody } from "./records";

const multipartParts = (
  form: unknown,
): Record<
  string,
  { disposition: string; contentType: string; body: Buffer }
> => {
  expect(form).toBeInstanceOf(FormData);
  const multipart = form as FormData;
  const raw = multipart.getBuffer();
  const delimiter = Buffer.from(`--${multipart.getBoundary()}`);
  const parts: Record<
    string,
    { disposition: string; contentType: string; body: Buffer }
  > = {};
  let start = raw.indexOf(delimiter) + delimiter.length;
  for (
    let end = raw.indexOf(delimiter, start);
    end !== -1;
    start = end + delimiter.length, end = raw.indexOf(delimiter, start)
  ) {
    const part = raw.subarray(start + 2, end - 2);
    const headerEnd = part.indexOf("\r\n\r\n");
    const headers = part
      .subarray(0, headerEnd)
      .toString("latin1")
      .split("\r\n");
    const disposition =
      headers.find((h) => h.startsWith("Content-Disposition")) ?? "";
    const contentType = headers.find((h) => h.startsWith("Content-Type")) ?? "";
    const name = /name="([^"]*)"/.exec(disposition)?.[1] ?? "";
    parts[name] = {
      disposition,
      contentType,
      body: part.subarray(headerEnd + 4),
    };
  }
  return parts;
};

describe("buildRawRequestBody", () => {
  test("returns the caller's data untouched when no form or file field is set", () => {
    const data = { name: "border-router-01" };
    expect(buildRawRequestBody(data, [], [], undefined)).toBe(data);
    expect(
      buildRawRequestBody(undefined, undefined, undefined, undefined),
    ).toBe(undefined);
  });

  test("refuses data together with form or file fields", () => {
    expect(() =>
      buildRawRequestBody(
        "body",
        [{ key: "description", value: "Campus" }],
        [],
        undefined,
      ),
    ).toThrow("Cannot specify both Data and File/Form Data.");
  });

  test("sends a binary form field byte for byte, as a field and not a file", () => {
    const bytes = Buffer.from([0xff, 0xfe, 0x41]);
    const parts = multipartParts(
      buildRawRequestBody(
        undefined,
        [{ key: "image", value: bytes }],
        [],
        undefined,
      ),
    );

    expect(parts.image?.disposition).toBe(
      'Content-Disposition: form-data; name="image"',
    );
    expect(parts.image?.body).toEqual(bytes);
  });

  test("sends an ArrayBuffer or typed array form field byte for byte", () => {
    const bytes = new Uint8Array([0xff, 0xfe, 0x41]);
    const parts = multipartParts(
      buildRawRequestBody(
        undefined,
        [
          { key: "buffer", value: bytes.buffer },
          { key: "words", value: new Uint16Array(bytes.buffer.slice(0, 2)) },
        ],
        [],
        undefined,
      ),
    );

    expect(parts.buffer?.body).toEqual(Buffer.from(bytes));
    expect(parts.words?.body).toEqual(Buffer.from([0xff, 0xfe]));
  });

  test("sends only the bytes a typed array views, not its whole buffer", () => {
    const backing = new Uint8Array([0x01, 0x02, 0xff, 0xfe, 0x41, 0x09]);
    const parts = multipartParts(
      buildRawRequestBody(
        undefined,
        [
          { key: "view", value: new Uint8Array(backing.buffer, 2, 3) },
          { key: "words", value: new Uint16Array(backing.buffer, 2, 2) },
        ],
        [],
        undefined,
      ),
    );

    expect(parts.view?.body).toEqual(Buffer.from([0xff, 0xfe, 0x41]));
    expect(parts.words?.body).toEqual(Buffer.from([0xff, 0xfe, 0x41, 0x09]));
  });

  test("keeps the content type of a DataPayload form field", () => {
    const bytes = Buffer.from([0xff, 0xfe, 0x41]);
    const payload = { data: bytes, contentType: "image/png" };
    expect(util.types.isBufferDataPayload(payload)).toBe(true);

    const parts = multipartParts(
      buildRawRequestBody(
        undefined,
        [
          { key: "image", value: payload },
          { key: "plain", value: bytes },
        ],
        [],
        undefined,
      ),
    );

    expect(parts.image?.contentType).toBe("Content-Type: image/png");
    expect(parts.image?.disposition).toBe(
      'Content-Disposition: form-data; name="image"',
    );
    expect(parts.image?.body).toEqual(bytes);
    expect(parts.plain?.contentType).toBe(
      "Content-Type: application/octet-stream",
    );
  });

  test("gives a file field part a Content-Type header", () => {
    const bytes = Buffer.from([0x50, 0x4b, 0x03, 0x04]);
    const parts = multipartParts(
      buildRawRequestBody(
        undefined,
        [],
        [
          {
            key: "archive",
            value: { data: bytes, contentType: "application/zip" },
          },
          { key: "config", value: "hostname core-01" },
        ],
        { archive: "bundle.zip" },
      ),
    );

    expect(parts.archive?.contentType).toBe("Content-Type: application/zip");
    expect(parts.archive?.body).toEqual(bytes);
    expect(parts.config?.contentType).toMatch(/^Content-Type: \S+/);
  });

  test("builds a multipart form from form and file fields", () => {
    const parts = multipartParts(
      buildRawRequestBody(
        undefined,
        [{ key: "description", value: "Campus" }],
        [{ key: "config", value: "hostname core-01" }],
        { config: "core-01.cfg" },
      ),
    );

    expect(parts.description?.disposition).toBe(
      'Content-Disposition: form-data; name="description"',
    );
    expect(parts.description?.body.toString()).toBe("Campus");
    expect(parts.config?.disposition).toBe(
      'Content-Disposition: form-data; name="config"; filename="core-01.cfg"',
    );
    expect(parts.config?.body.toString()).toBe("hostname core-01");
  });

  test("names a file after its key when no file name is given", () => {
    const parts = multipartParts(
      buildRawRequestBody(
        undefined,
        [],
        [{ key: "config", value: "hostname core-01" }],
        undefined,
      ),
    );

    expect(parts.config?.disposition).toBe(
      'Content-Disposition: form-data; name="config"; filename="config"',
    );
  });
});
