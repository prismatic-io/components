import { describe, test, expect } from "vitest";
import type { ImapChangesObject } from "../types";
import { resolveImapRecordChanges } from "./polling";

describe("resolveImapRecordChanges", () => {
  test("returns empty array for undefined input", () => {
    expect(resolveImapRecordChanges(undefined)).toEqual([]);
  });

  test("returns empty array for non-array input", () => {
    expect(
      resolveImapRecordChanges("not an array" as unknown as ImapChangesObject),
    ).toEqual([]);
  });

  test("returns empty array for empty array", () => {
    expect(resolveImapRecordChanges([])).toEqual([]);
  });

  test("maps each email as changeType created", () => {
    const emails = [
      { uid: 1066, envelope: { subject: "Test" }, flags: [] },
      { uid: 1067, envelope: { subject: "Test 2" }, flags: ["\\Seen"] },
    ];
    const result = resolveImapRecordChanges(emails);
    expect(result).toHaveLength(2);
    expect(result[0]).toEqual({ changeType: "created", record: emails[0] });
    expect(result[1]).toEqual({ changeType: "created", record: emails[1] });
  });
});
