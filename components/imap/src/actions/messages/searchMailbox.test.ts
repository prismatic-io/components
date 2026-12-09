import type { ConnectionDefinition } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient } from "../../client";
import { imapConnection } from "../../connections";
import { searchMailboxExamplePayload } from "../../examplePayloads";
import { searchMailbox } from "./searchMailbox";

vi.mock("../../client", () => ({ createClient: vi.fn() }));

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

const mockClient = (search: ReturnType<typeof vi.fn>) => {
  const client = {
    connect: vi.fn().mockResolvedValue(undefined),
    getMailboxLock: vi.fn().mockResolvedValue({ release: vi.fn() }),
    search,
    close: vi.fn(),
  };
  vi.mocked(createClient).mockReturnValue(
    client as unknown as ReturnType<typeof createClient>,
  );
  return client;
};

type SearchParams = Parameters<typeof searchMailbox.perform>[1];

const baseParams = {
  connection,
  mailbox: "INBOX",
  from: "sender@example.com",
  to: "recipient@example.com",
  readUnread: "all",
  filterOptions: undefined,
} as unknown as SearchParams;

describe("searchMailbox", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  test.each([
    ["unread", { seen: false }],
    ["read", { seen: true }],
    ["all", { all: true }],
  ])(
    "maps readUnread %s to the search criteria and searches by UID",
    async (readUnread, criteria) => {
      const client = mockClient(
        vi.fn().mockResolvedValue(searchMailboxExamplePayload.data),
      );

      const { result } = await invoke(searchMailbox, {
        ...baseParams,
        readUnread,
      } as SearchParams);

      expect(client.getMailboxLock).toHaveBeenCalledWith("INBOX");
      expect(client.search).toHaveBeenCalledWith(
        {
          from: "sender@example.com",
          to: "recipient@example.com",
          ...criteria,
        },
        { uid: true },
      );
      expect(result).toEqual(searchMailboxExamplePayload);
      expect(client.close).toHaveBeenCalledTimes(1);
    },
  );

  test("lets Filter Options keys override From and To", async () => {
    const client = mockClient(vi.fn().mockResolvedValue([]));

    await invoke(searchMailbox, {
      ...baseParams,
      filterOptions: { from: "override@example.com", subject: "report" },
    } as SearchParams);

    expect(client.search).toHaveBeenCalledWith(
      {
        from: "override@example.com",
        to: "recipient@example.com",
        subject: "report",
        all: true,
      },
      { uid: true },
    );
  });

  test("sends omitted From and To as undefined keys, never as empty strings", async () => {
    const client = mockClient(vi.fn().mockResolvedValue([]));

    await invoke(searchMailbox, {
      ...baseParams,
      from: undefined,
      to: undefined,
    } as unknown as SearchParams);

    const [options] = client.search.mock.calls[0];
    expect(Object.keys(options)).toEqual(["from", "to", "all"]);
    expect(options).toStrictEqual({
      from: undefined,
      to: undefined,
      all: true,
    });
  });

  test("surfaces a SEARCH failure and still closes the client", async () => {
    const client = mockClient(
      vi.fn().mockRejectedValue(new Error("Command failed")),
    );

    await expect(invoke(searchMailbox, baseParams)).rejects.toThrow(
      "Command failed",
    );
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("fails when the server refuses the search", async () => {
    const client = mockClient(vi.fn().mockResolvedValue(false));

    await expect(invoke(searchMailbox, baseParams)).rejects.toThrow(
      'The server refused the search in mailbox "INBOX".',
    );
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test.each([
    ["text that is not JSON", "not json"],
    ["an array", [1, 2]],
    ["a number", 5],
    ["a boolean", true],
    ["null", null],
  ])(
    "refuses %s as Filter Options before connecting",
    async (_name, filterOptions) => {
      await expect(
        invoke(searchMailbox, {
          ...baseParams,
          filterOptions,
        } as unknown as SearchParams),
      ).rejects.toThrow(
        'Filter Options must be a JSON object, such as {"subject": "report"}.',
      );
      expect(createClient).not.toHaveBeenCalled();
    },
  );
});
