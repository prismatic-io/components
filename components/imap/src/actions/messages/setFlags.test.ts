import type { ConnectionDefinition } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient } from "../../client";
import { imapConnection } from "../../connections";
import { setFlags } from "./setFlags";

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

describe("setFlags", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  test("opens the mailbox before replacing the flags", async () => {
    const calls: string[] = [];
    const client = {
      connect: vi.fn().mockResolvedValue(undefined),
      mailboxOpen: vi.fn().mockImplementation(async () => {
        calls.push("mailboxOpen");
      }),
      messageFlagsSet: vi.fn().mockImplementation(async () => {
        calls.push("messageFlagsSet");
        return true;
      }),
      close: vi.fn(),
    };
    vi.mocked(createClient).mockReturnValue(
      client as unknown as ReturnType<typeof createClient>,
    );

    const result = await invoke(setFlags, {
      connection,
      mailbox: "INBOX",
      range: "42",
      flags: ["\\Seen"],
    });

    expect(client.mailboxOpen).toHaveBeenCalledWith("INBOX");
    expect(client.messageFlagsSet).toHaveBeenCalledWith("42", ["\\Seen"], {
      uid: true,
    });
    expect(calls).toEqual(["mailboxOpen", "messageFlagsSet"]);
    expect(result.result).toEqual({ data: true });
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("surfaces a mailbox open failure without setting flags and closes the client", async () => {
    const client = {
      connect: vi.fn().mockResolvedValue(undefined),
      mailboxOpen: vi
        .fn()
        .mockRejectedValue(new Error("Mailbox does not exist")),
      messageFlagsSet: vi.fn(),
      close: vi.fn(),
    };
    vi.mocked(createClient).mockReturnValue(
      client as unknown as ReturnType<typeof createClient>,
    );

    await expect(
      invoke(setFlags, {
        connection,
        mailbox: "Missing",
        range: "1",
        flags: ["\\Seen"],
      }),
    ).rejects.toThrow("Mailbox does not exist");
    expect(client.messageFlagsSet).not.toHaveBeenCalled();
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test.each([
    ["an empty list", []],
    ["a list of blank entries", ["", "  "]],
  ])("refuses %s instead of clearing every flag", async (_name, flags) => {
    await expect(
      invoke(setFlags, { connection, mailbox: "INBOX", range: "1:*", flags }),
    ).rejects.toThrow("Flags must contain at least one flag, such as \\Seen.");
    expect(createClient).not.toHaveBeenCalled();
  });

  test("refuses a flag the mailbox does not accept before replacing anything", async () => {
    const client = {
      connect: vi.fn().mockResolvedValue(undefined),
      mailbox: { path: "INBOX", permanentFlags: new Set(["\\Seen"]) },
      mailboxOpen: vi.fn().mockResolvedValue(undefined),
      messageFlagsSet: vi.fn(),
      close: vi.fn(),
    };
    vi.mocked(createClient).mockReturnValue(
      client as unknown as ReturnType<typeof createClient>,
    );

    await expect(
      invoke(setFlags, {
        connection,
        mailbox: "INBOX",
        range: "42",
        flags: ["\\Seen", "Project-X"],
      }),
    ).rejects.toThrow(
      'Mailbox "INBOX" does not accept these flags, so the server would not store them: Project-X.',
    );
    expect(client.messageFlagsSet).not.toHaveBeenCalled();
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("fails when the server does not apply the flags", async () => {
    const client = {
      connect: vi.fn().mockResolvedValue(undefined),
      mailboxOpen: vi.fn().mockResolvedValue(undefined),
      messageFlagsSet: vi.fn().mockResolvedValue(false),
      close: vi.fn(),
    };
    vi.mocked(createClient).mockReturnValue(
      client as unknown as ReturnType<typeof createClient>,
    );

    await expect(
      invoke(setFlags, {
        connection,
        mailbox: "INBOX",
        range: "42",
        flags: ["\\Seen"],
      }),
    ).rejects.toThrow(
      'The server did not set the flags on range "42" in mailbox "INBOX". The range may match no message, or the mailbox may be read-only.',
    );
    expect(client.close).toHaveBeenCalledTimes(1);
  });
});
