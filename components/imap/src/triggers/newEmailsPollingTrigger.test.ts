import type { ConnectionDefinition } from "@prismatic-io/spectral";
import {
  createConnection,
  defaultTriggerPayload,
} from "@prismatic-io/spectral/testing";
import { type ParsedMail, simpleParser } from "mailparser";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient } from "../client";
import { imapConnection } from "../connections";
import type { ImapEmailRecord, ImapPollingState } from "../types";
import { newEmailsPollingTrigger } from "./newEmailsPollingTrigger";

vi.mock("../client", () => ({ createClient: vi.fn() }));
vi.mock("mailparser", () => ({ simpleParser: vi.fn() }));

const connection = createConnection(imapConnection as ConnectionDefinition, {
  host: "imap.example.com",
  port: 993,
  secure: true,
  user: "user@example.com",
  pass: "password",
  minVersion: "TLSv1.2",
  maxVersion: "TLSv1.3",
  minDHSize: "1024",
});

interface FakeMailbox {
  uids: number[];
  uidValidity: bigint;
  statusQueue?: ({ uidNext?: number; uidValidity?: bigint } | false)[];
  arriveAfterStatus?: number[];
  searchResult?: number[] | false;
}

const message = (uid: number) => ({
  seq: uid,
  uid,
  envelope: { subject: `Message ${uid}` },
  flags: new Set<string>(),
  internalDate: "2026-02-18T23:02:20.000Z",
  size: 1000 + uid,
  source: Buffer.from(`raw ${uid}`),
});

const matchRange = (uids: number[], range: string): number[] => {
  const [startText, end] = range.split(":");
  const start = Number(startText);
  if (end !== "*") throw new Error(`Unexpected range ${range}`);
  const sorted = [...uids].sort((a, b) => a - b);
  const matched = sorted.filter((uid) => uid >= start);
  if (matched.length === 0 && sorted.length > 0) {
    return [sorted[sorted.length - 1]];
  }
  return matched;
};

const mockClient = (mailbox: FakeMailbox) => {
  const client = {
    connect: vi.fn().mockResolvedValue(undefined),
    status: vi.fn(async (path: string) => {
      const queued = mailbox.statusQueue?.shift();
      const live = {
        path,
        uidNext: Math.max(0, ...mailbox.uids) + 1,
        uidValidity: mailbox.uidValidity,
      };
      if (mailbox.arriveAfterStatus) {
        mailbox.uids.push(...mailbox.arriveAfterStatus);
        mailbox.arriveAfterStatus = undefined;
      }
      if (queued === false) return false;
      return queued ? { path, ...queued } : live;
    }),
    getMailboxLock: vi.fn().mockResolvedValue({ release: vi.fn() }),
    search: vi.fn(async () => mailbox.searchResult ?? []),
    fetch: vi.fn(async function* (range: string) {
      for (const uid of matchRange(mailbox.uids, range)) {
        yield message(uid);
      }
    }),
    messageFlagsAdd: vi.fn().mockResolvedValue(true),
    close: vi.fn(),
  };
  vi.mocked(createClient).mockReturnValue(
    client as unknown as ReturnType<typeof createClient>,
  );
  return client;
};

const createContext = (initial: ImapPollingState) => {
  let state: ImapPollingState = initial;
  const context = {
    debug: { enabled: false },
    logger: { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() },
    polling: {
      getState: () => state,
      setState: (next: ImapPollingState) => {
        state = next;
      },
    },
  };
  return { context, getState: () => state };
};

interface Params {
  lookBackDate?: string;
  fetchContent?: boolean;
  markAsRead?: boolean;
}

const poll = async (
  context: ReturnType<typeof createContext>["context"],
  params: Params = {},
) => {
  const result = await newEmailsPollingTrigger.perform(
    context as never,
    defaultTriggerPayload(),
    {
      connection,
      mailbox: "INBOX",
      lookBackDate: params.lookBackDate ?? "",
      fetchContent: params.fetchContent ?? false,
      markAsRead: params.markAsRead ?? false,
    } as never,
  );
  const data = (result as { payload: { body: { data: ImapEmailRecord[] } } })
    .payload.body.data;
  return {
    uids: data.map((email) => email.uid),
    data,
    polledNoChanges: (result as { polledNoChanges?: boolean }).polledNoChanges,
  };
};

describe("newEmailsPollingTrigger", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  test("New Emails is opt-in batchable with a default batch size", () => {
    expect(newEmailsPollingTrigger.triggerResolverSupport).toBe("valid");
    expect(newEmailsPollingTrigger.batchConfig).toEqual({ batchSize: 50 });
    expect(
      newEmailsPollingTrigger.triggerResolver?.resolveItems,
    ).toBeInstanceOf(Function);
  });

  test("resolveItems flattens the payload shape perform actually returns", () => {
    const email: ImapEmailRecord = {
      uid: 1066,
      envelope: { subject: "Weekly Team Update" },
      flags: [],
      internalDate: "2026-02-18T23:02:20.000Z",
      size: 33932,
    };
    const payload = { ...defaultTriggerPayload(), body: { data: [email] } };
    expect(
      newEmailsPollingTrigger.triggerResolver?.resolveItems?.({} as never, {
        payload,
      }),
    ).toEqual([{ changeType: "created", record: email }]);
  });

  test("seeds the cursor on the first poll without a Look-back Date", async () => {
    mockClient({ uids: [1, 2, 3], uidValidity: BigInt(7) });
    const { context, getState } = createContext({});

    const result = await poll(context);

    expect(result.uids).toEqual([]);
    expect(result.polledNoChanges).toBe(true);
    expect(getState()).toMatchObject({ lastUidNext: 4, uidValidity: "7" });
  });

  test("delivers new messages and parses content when Fetch Content is on", async () => {
    vi.mocked(simpleParser).mockResolvedValue({
      text: "Hello",
      html: "<p>Hello</p>",
      attachments: [
        {
          filename: "a.pdf",
          size: 10,
          contentType: "application/pdf",
          content: Buffer.from("x"),
        },
      ],
    } as ParsedMail);
    mockClient({ uids: [1, 2, 3, 4], uidValidity: BigInt(7) });
    const { context, getState } = createContext({
      lastUidNext: 3,
      uidValidity: "7",
    });

    const result = await poll(context, { fetchContent: true });

    expect(result.uids).toEqual([3, 4]);
    expect(result.data[0]).toEqual({
      uid: 3,
      envelope: { subject: "Message 3" },
      flags: [],
      internalDate: "2026-02-18T23:02:20.000Z",
      size: 1003,
      text: "Hello",
      html: "<p>Hello</p>",
      attachments: [
        { filename: "a.pdf", size: 10, contentType: "application/pdf" },
      ],
    });
    expect(getState()).toMatchObject({ lastUidNext: 5, uidValidity: "7" });
  });

  test("L1: throws instead of re-seeding when STATUS answers NO", async () => {
    mockClient({
      uids: [10, 11, 12],
      uidValidity: BigInt(7),
      statusQueue: [false],
    });
    const initial = { lastUidNext: 10, uidValidity: "7" };
    const { context, getState } = createContext(initial);

    await expect(poll(context)).rejects.toThrow(
      'Could not read UIDNEXT/UIDVALIDITY for mailbox "INBOX".',
    );
    expect(getState()).toEqual(initial);
  });

  test("keeps the stored position when the Look-back Date SEARCH fails", async () => {
    mockClient({
      uids: [1, 2, 3, 4],
      uidValidity: BigInt(8),
      searchResult: false,
    });
    const initial = { lastUidNext: 50, uidValidity: "7" };
    const { context, getState } = createContext(initial);

    await expect(poll(context, { lookBackDate: "2026-01-01" })).rejects.toThrow(
      "Could not search the mailbox for emails since 2026-01-01.",
    );
    expect(getState()).toEqual(initial);
  });

  test("L2: re-syncs from the Look-back Date after a UIDVALIDITY change", async () => {
    const client = mockClient({
      uids: [1, 2, 3, 4],
      uidValidity: BigInt(8),
      searchResult: [2, 3, 4],
    });
    const { context, getState } = createContext({
      lastUidNext: 50,
      uidValidity: "7",
    });

    const result = await poll(context, { lookBackDate: "2026-01-01" });

    expect(client.search).toHaveBeenCalled();
    expect(result.uids).toEqual([2, 3, 4]);
    expect(getState()).toMatchObject({ lastUidNext: 5, uidValidity: "8" });
  });

  test("L3: a message arriving between STATUS and FETCH is delivered once", async () => {
    mockClient({
      uids: [9, 10],
      uidValidity: BigInt(7),
      arriveAfterStatus: [11],
    });
    const { context } = createContext({ lastUidNext: 10, uidValidity: "7" });

    const first = await poll(context);
    const second = await poll(context);

    expect(first.uids).toEqual([10, 11]);
    expect(second.uids).toEqual([]);
  });

  test("L4: does not redeliver the highest message when the new ones are gone", async () => {
    const client = mockClient({
      uids: [9],
      uidValidity: BigInt(7),
      statusQueue: [{ uidNext: 11, uidValidity: BigInt(7) }],
    });
    const { context, getState } = createContext({
      lastUidNext: 10,
      uidValidity: "7",
    });

    const result = await poll(context, { markAsRead: true });

    expect(result.uids).toEqual([]);
    expect(result.polledNoChanges).toBe(true);
    expect(client.messageFlagsAdd).not.toHaveBeenCalled();
    expect(getState()).toMatchObject({ lastUidNext: 11 });
  });

  test("L5: Mark as Read flags only the delivered messages", async () => {
    const client = mockClient({
      uids: [9, 10, 11],
      uidValidity: BigInt(7),
    });
    const { context } = createContext({ lastUidNext: 10, uidValidity: "7" });

    await poll(context, { markAsRead: true });

    expect(client.messageFlagsAdd).toHaveBeenCalledWith("10:11", ["\\Seen"], {
      uid: true,
    });
  });

  test("L6: a Look-back Date matching a very large mailbox does not overflow the stack", async () => {
    const searchResult = Array.from({ length: 500_000 }, (_, i) => i + 1);
    mockClient({ uids: [1, 2], uidValidity: BigInt(7), searchResult });
    const { context } = createContext({});

    const result = await poll(context, { lookBackDate: "2026-01-01" });

    expect(result.uids).toEqual([1, 2]);
  });
});
