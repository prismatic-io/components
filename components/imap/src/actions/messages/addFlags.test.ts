import type { ConnectionDefinition } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient } from "../../client";
import { imapConnection } from "../../connections";
import { addFlagsExamplePayload } from "../../examplePayloads";
import { addFlags } from "./addFlags";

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

const mockClient = <T extends Record<string, unknown>>(ops: T) => {
  const client = {
    connect: vi.fn().mockResolvedValue(undefined),
    close: vi.fn(),
    ...ops,
  };
  vi.mocked(createClient).mockReturnValue(
    client as unknown as ReturnType<typeof createClient>,
  );
  return client;
};

describe("addFlags", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  test("opens the mailbox, adds the flags by UID and closes the client", async () => {
    const client = mockClient({
      mailboxOpen: vi.fn().mockResolvedValue(undefined),
      messageFlagsAdd: vi.fn().mockResolvedValue(addFlagsExamplePayload.data),
    });

    const { result } = await invoke(addFlags, {
      connection,
      mailbox: "INBOX",
      range: "1,2,4:6",
      flags: ["\\Seen", "\\Flagged"],
    });

    expect(client.mailboxOpen).toHaveBeenCalledWith("INBOX");
    expect(client.messageFlagsAdd).toHaveBeenCalledWith(
      "1,2,4:6",
      ["\\Seen", "\\Flagged"],
      { uid: true },
    );
    expect(client.mailboxOpen.mock.invocationCallOrder[0]).toBeLessThan(
      client.messageFlagsAdd.mock.invocationCallOrder[0],
    );
    expect(result).toEqual(addFlagsExamplePayload);
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("surfaces a mailbox open failure without adding flags and closes the client", async () => {
    const client = mockClient({
      mailboxOpen: vi
        .fn()
        .mockRejectedValue(new Error("Mailbox does not exist")),
      messageFlagsAdd: vi.fn(),
    });

    await expect(
      invoke(addFlags, {
        connection,
        mailbox: "Missing",
        range: "1",
        flags: ["\\Seen"],
      }),
    ).rejects.toThrow("Mailbox does not exist");
    expect(client.messageFlagsAdd).not.toHaveBeenCalled();
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("refuses a flag the mailbox does not accept before storing anything", async () => {
    const client = mockClient({
      mailbox: { path: "INBOX", permanentFlags: new Set(["\\Seen"]) },
      mailboxOpen: vi.fn().mockResolvedValue(undefined),
      messageFlagsAdd: vi.fn(),
    });

    await expect(
      invoke(addFlags, {
        connection,
        mailbox: "INBOX",
        range: "1",
        flags: ["\\Seen", "Project-X"],
      }),
    ).rejects.toThrow(
      'Mailbox "INBOX" does not accept these flags, so the server would not store them: Project-X.',
    );
    expect(client.messageFlagsAdd).not.toHaveBeenCalled();
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("fails when the server does not apply the flags", async () => {
    const client = mockClient({
      mailboxOpen: vi.fn().mockResolvedValue(undefined),
      messageFlagsAdd: vi.fn().mockResolvedValue(false),
    });

    await expect(
      invoke(addFlags, {
        connection,
        mailbox: "INBOX",
        range: "1:3",
        flags: ["\\Seen"],
      }),
    ).rejects.toThrow(
      'The server did not add the flags to range "1:3" in mailbox "INBOX". The range may match no message, or the mailbox may be read-only.',
    );
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("refuses a list with no flag before connecting", async () => {
    await expect(
      invoke(addFlags, { connection, mailbox: "INBOX", range: "1", flags: [] }),
    ).rejects.toThrow("Flags must contain at least one flag, such as \\Seen.");
    expect(createClient).not.toHaveBeenCalled();
  });
});
