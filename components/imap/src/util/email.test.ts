import type { FetchMessageObject } from "imapflow";
import { simpleParser } from "mailparser";
import { afterEach, describe, expect, test, vi } from "vitest";
import { toEmailRecord } from "./email";

vi.mock("mailparser", () => ({ simpleParser: vi.fn() }));

const message = {
  uid: 500,
  envelope: { subject: "Broken" },
  flags: new Set(["\\Recent"]),
  internalDate: "2026-11-27T10:00:00.000Z",
  size: 128,
  source: Buffer.from("not a valid MIME message"),
} as unknown as FetchMessageObject;

describe("toEmailRecord", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  test("delivers the envelope with a parseError when the body cannot be parsed", async () => {
    vi.mocked(simpleParser).mockRejectedValue(new Error("Unexpected end"));

    const record = await toEmailRecord(message, true);

    expect(record).toEqual({
      uid: 500,
      envelope: { subject: "Broken" },
      flags: ["\\Recent"],
      internalDate: "2026-11-27T10:00:00.000Z",
      size: 128,
      parseError: "Unexpected end",
    });
  });

  test("does not parse when Fetch Content is off", async () => {
    const record = await toEmailRecord(message, false);

    expect(simpleParser).not.toHaveBeenCalled();
    expect(record.parseError).toBeUndefined();
  });
});
