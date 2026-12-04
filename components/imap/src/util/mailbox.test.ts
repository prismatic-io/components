import type { FetchMessageObject, ImapFlow } from "imapflow";
import { describe, expect, test, vi } from "vitest";
import { findLookBackStartUid, markMessagesAsRead, toUidSet } from "./mailbox";

const messagesWithUids = (uids: number[]) =>
  uids.map((uid) => ({ uid }) as FetchMessageObject);

describe("toUidSet", () => {
  test("compresses consecutive UIDs into ranges", () => {
    expect(toUidSet([10, 11, 12, 15, 17, 18])).toBe("10:12,15,17:18");
  });

  test("sorts the UIDs and drops duplicates first", () => {
    expect(toUidSet([5, 3, 4, 4, 9])).toBe("3:5,9");
  });

  test("returns an empty string for no UIDs", () => {
    expect(toUidSet([])).toBe("");
  });

  test("keeps a large contiguous backfill to a single range", () => {
    const uids = Array.from({ length: 20000 }, (_, i) => i + 1);
    expect(toUidSet(uids)).toBe("1:20000");
  });
});

describe("markMessagesAsRead", () => {
  test("flags the delivered UIDs as a compressed UID set", async () => {
    const messageFlagsAdd = vi.fn().mockResolvedValue(true);
    const client = { messageFlagsAdd } as unknown as ImapFlow;

    await markMessagesAsRead(client, messagesWithUids([10, 11, 12, 20]));

    expect(messageFlagsAdd).toHaveBeenCalledWith("10:12,20", ["\\Seen"], {
      uid: true,
    });
  });

  test("throws when the server does not apply the Seen flag", async () => {
    const client = {
      messageFlagsAdd: vi.fn().mockResolvedValue(false),
    } as unknown as ImapFlow;

    await expect(
      markMessagesAsRead(client, messagesWithUids([10])),
    ).rejects.toThrow(
      "Could not mark the delivered emails as read. The mailbox may be read-only or may not accept the \\Seen flag; turn off Mark as Read to keep receiving emails.",
    );
  });

  test("sends nothing when no email was delivered", async () => {
    const messageFlagsAdd = vi.fn();
    const client = { messageFlagsAdd } as unknown as ImapFlow;

    await markMessagesAsRead(client, []);

    expect(messageFlagsAdd).not.toHaveBeenCalled();
  });
});

describe("findLookBackStartUid", () => {
  test("returns the lowest matching UID", async () => {
    const client = {
      search: vi.fn().mockResolvedValue([42, 7, 19]),
    } as unknown as ImapFlow;

    await expect(findLookBackStartUid(client, "2025-01-01")).resolves.toBe(7);
  });

  test("returns undefined when no email matches", async () => {
    const client = {
      search: vi.fn().mockResolvedValue([]),
    } as unknown as ImapFlow;

    await expect(
      findLookBackStartUid(client, "2025-01-01"),
    ).resolves.toBeUndefined();
  });

  test("throws instead of skipping the backfill when SEARCH fails", async () => {
    const client = {
      search: vi.fn().mockResolvedValue(false),
    } as unknown as ImapFlow;

    await expect(findLookBackStartUid(client, "2025-01-01")).rejects.toThrow(
      "Could not search the mailbox for emails since 2025-01-01.",
    );
  });
});
