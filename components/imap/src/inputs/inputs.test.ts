import { describe, expect, test } from "vitest";
import { mailbox, path } from "./common";
import {
  content,
  flags,
  messageIndex,
  range,
  searchMailboxInputs,
} from "./messages";
import { newEmailsPollingTriggerInputs } from "./triggers";

describe("optional string inputs cleaned with toOptionalString", () => {
  const { from, to } = searchMailboxInputs;

  test.each([
    ["from", from.clean],
    ["to", to.clean],
  ])(
    "%s keeps a value and turns an empty one into undefined",
    (_name, clean) => {
      expect(clean("sender@example.com")).toBe("sender@example.com");
      expect(clean("")).toBeUndefined();
      expect(clean(undefined)).toBeUndefined();
    },
  );
});

describe("string inputs cleaned with util.types.toString", () => {
  test.each([
    ["mailbox", mailbox.clean],
    ["path", path.clean],
    ["range", range.clean],
    ["content", content.clean],
    ["messageIndex", messageIndex.clean],
  ])("%s keeps a valid string and coerces non-strings", (_name, clean) => {
    expect(clean("INBOX/Archive")).toBe("INBOX/Archive");
    expect(clean(42)).toBe("42");
    expect(clean(undefined)).toBe("");
    expect(clean(null)).toBe("");
    expect(clean(" INBOX ")).toBe(" INBOX ");
    expect(clean({ a: 1 })).toBe("[object Object]");
  });
});

describe("readUnread clean", () => {
  const { readUnread } = searchMailboxInputs;

  test("keeps each model value", () => {
    expect(readUnread.clean("all")).toBe("all");
    expect(readUnread.clean("unread")).toBe("unread");
    expect(readUnread.clean("read")).toBe("read");
  });

  test("passes a value outside the model through unchanged", () => {
    expect(readUnread.clean("archived")).toBe("archived");
    expect(readUnread.clean(undefined)).toBe("");
  });
});

describe("filterOptions clean", () => {
  const { filterOptions } = searchMailboxInputs;

  test("parses a JSON object string and keeps an object", () => {
    expect(
      filterOptions.clean('{"since":"2025-01-01","subject":"example"}'),
    ).toEqual({ since: "2025-01-01", subject: "example" });
    expect(filterOptions.clean({ recent: true })).toEqual({ recent: true });
    expect(filterOptions.clean(undefined)).toBeUndefined();
  });

  test("returns undefined for an empty value", () => {
    expect(filterOptions.clean("")).toBeUndefined();
  });

  test("returns text that is not JSON unchanged", () => {
    expect(filterOptions.clean("not json")).toBe("not json");
  });
});

describe("flags clean", () => {
  test("passes a list of flags through unchanged", () => {
    expect(flags.clean(["\\Seen", "\\Flagged"])).toEqual([
      "\\Seen",
      "\\Flagged",
    ]);
  });

  test("casts a non-array value without validating it", () => {
    expect(flags.clean("\\Seen")).toBe("\\Seen");
    expect(flags.clean(["", "\\Seen"])).toEqual(["", "\\Seen"]);
    expect(flags.clean([])).toEqual([]);
    expect(flags.clean(undefined)).toBeUndefined();
  });
});

describe("searchMailbox input order", () => {
  test("lists the required inputs before the optional ones", () => {
    expect(Object.keys(searchMailboxInputs)).toEqual([
      "connection",
      "mailbox",
      "readUnread",
      "from",
      "to",
      "filterOptions",
    ]);
  });
});

describe("trigger boolean inputs cleaned with util.types.toBool", () => {
  const { fetchContent, markAsRead } = newEmailsPollingTriggerInputs;

  test.each([
    ["fetchContent", fetchContent.clean],
    ["markAsRead", markAsRead.clean],
  ])(
    "%s converts boolean strings and defaults empty to false",
    (_name, clean) => {
      expect(clean("true")).toBe(true);
      expect(clean(true)).toBe(true);
      expect(clean("false")).toBe(false);
      expect(clean(false)).toBe(false);
      expect(clean("")).toBe(false);
      expect(clean(undefined)).toBe(false);
    },
  );

  test.each([
    ["fetchContent", fetchContent.clean],
    ["markAsRead", markAsRead.clean],
  ])("%s treats any other non-empty string as true", (_name, clean) => {
    expect(clean("abc")).toBe(true);
  });
});
