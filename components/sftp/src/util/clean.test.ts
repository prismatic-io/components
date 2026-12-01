import { toBufferData } from "./clean";

describe("toBufferData", () => {
  test("converts a string to a Buffer", () => {
    const result = toBufferData("hello world");
    expect(Buffer.isBuffer(result)).toBe(true);
    expect(result.toString()).toBe("hello world");
  });

  test("converts an object to a JSON-stringified Buffer", () => {
    const obj = { key: "value", num: 42 };
    const result = toBufferData(obj);
    expect(Buffer.isBuffer(result)).toBe(true);
    expect(JSON.parse(result.toString())).toEqual(obj);
  });

  test("passes through data from an isData value", () => {
    const buf = Buffer.from("binary content");
    const dataValue = { data: buf, contentType: "application/octet-stream" };
    const result = toBufferData(dataValue);
    expect(result).toBe(buf);
  });
});
