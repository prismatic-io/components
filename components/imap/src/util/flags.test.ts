import type { ImapFlow } from "imapflow";
import { describe, expect, test } from "vitest";
import { assertFlagsAccepted, assertFlagsValid, toFlagList } from "./flags";

describe("toFlagList", () => {
  test("keeps the requested flags as strings", () => {
    expect(toFlagList(["\\Seen", "Project-X"])).toEqual([
      "\\Seen",
      "Project-X",
    ]);
  });

  test("trims each flag and leaves out blank entries", () => {
    expect(toFlagList([" \\Seen ", "", "Project-X"])).toEqual([
      "\\Seen",
      "Project-X",
    ]);
  });

  test("treats a single flag string as a one-flag list", () => {
    expect(toFlagList("\\Seen")).toEqual(["\\Seen"]);
  });

  test.each([
    ["an empty list", []],
    ["a list of blank entries", ["", "  "]],
    ["undefined", undefined],
    ["null", null],
    ["a blank string", " "],
  ])("refuses %s", (_name, flags) => {
    expect(() => toFlagList(flags)).toThrow(
      "Flags must contain at least one flag, such as \\Seen.",
    );
  });
});

describe("assertFlagsValid", () => {
  test("accepts system flags and keywords", () => {
    expect(() => assertFlagsValid(["\\Seen", "Project-X"])).not.toThrow();
  });

  test("names every flag that is not a valid IMAP flag or cannot be changed", () => {
    expect(() => assertFlagsValid(["\\Seen", "\\Recent", "two words"])).toThrow(
      "These flags are not valid IMAP flags or cannot be changed, so the server would not receive them: \\Recent, two words.",
    );
  });
});

describe("assertFlagsAccepted", () => {
  const clientWithPermanentFlags = (permanentFlags?: string[]) =>
    ({
      mailbox: {
        path: "INBOX",
        permanentFlags: permanentFlags && new Set(permanentFlags),
      },
    }) as unknown as ImapFlow;

  test("accepts flags the mailbox lists in PERMANENTFLAGS, in any case for system flags", () => {
    const client = clientWithPermanentFlags(["\\Seen", "\\Flagged"]);
    expect(() =>
      assertFlagsAccepted(client, "INBOX", ["\\seen", "\\Flagged"]),
    ).not.toThrow();
  });

  test("accepts any keyword when PERMANENTFLAGS includes \\*", () => {
    const client = clientWithPermanentFlags(["\\Seen", "\\*"]);
    expect(() =>
      assertFlagsAccepted(client, "INBOX", ["Project-X"]),
    ).not.toThrow();
  });

  test("accepts every flag when the server sent no PERMANENTFLAGS", () => {
    const client = clientWithPermanentFlags(undefined);
    expect(() =>
      assertFlagsAccepted(client, "INBOX", ["Project-X"]),
    ).not.toThrow();
  });

  test("refuses a flag that is not a valid IMAP flag before checking the mailbox", () => {
    const client = clientWithPermanentFlags(["\\Seen", "\\*"]);
    expect(() =>
      assertFlagsAccepted(client, "Archive", [
        "\\Seen",
        "\\Recent",
        "two words",
      ]),
    ).toThrow(
      "These flags are not valid IMAP flags or cannot be changed, so the server would not receive them: \\Recent, two words.",
    );
  });

  test("names every flag the mailbox would drop", () => {
    const client = clientWithPermanentFlags(["\\Seen"]);
    expect(() =>
      assertFlagsAccepted(client, "Archive", ["\\Seen", "Project-X", "Other"]),
    ).toThrow(
      'Mailbox "Archive" does not accept these flags, so the server would not store them: Project-X, Other.',
    );
  });
});
