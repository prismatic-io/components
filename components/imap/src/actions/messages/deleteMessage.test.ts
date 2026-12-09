import type { ConnectionDefinition } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient } from "../../client";
import { imapConnection } from "../../connections";
import { deleteMessageExamplePayload } from "../../examplePayloads";
import { deleteMessage } from "./deleteMessage";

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

describe("deleteMessage", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  test("opens the mailbox, deletes the message by UID and closes the client", async () => {
    const client = mockClient({
      mailboxOpen: vi.fn().mockResolvedValue(undefined),
      messageDelete: vi
        .fn()
        .mockResolvedValue(deleteMessageExamplePayload.data),
    });

    const { result } = await invoke(deleteMessage, {
      connection,
      mailbox: "INBOX",
      messageIndex: "5",
    });

    expect(client.mailboxOpen).toHaveBeenCalledWith("INBOX");
    expect(client.messageDelete).toHaveBeenCalledWith("5", { uid: true });
    expect(client.mailboxOpen.mock.invocationCallOrder[0]).toBeLessThan(
      client.messageDelete.mock.invocationCallOrder[0],
    );
    expect(result).toEqual(deleteMessageExamplePayload);
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("surfaces a mailbox open failure without deleting and closes the client", async () => {
    const client = mockClient({
      mailboxOpen: vi
        .fn()
        .mockRejectedValue(new Error("Mailbox does not exist")),
      messageDelete: vi.fn(),
    });

    await expect(
      invoke(deleteMessage, {
        connection,
        mailbox: "Missing",
        messageIndex: "5",
      }),
    ).rejects.toThrow("Mailbox does not exist");
    expect(client.messageDelete).not.toHaveBeenCalled();
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("trims the UID before deleting", async () => {
    const client = mockClient({
      mailboxOpen: vi.fn().mockResolvedValue(undefined),
      messageDelete: vi.fn().mockResolvedValue(true),
    });

    await invoke(deleteMessage, {
      connection,
      mailbox: "INBOX",
      messageIndex: " 5 ",
    });

    expect(client.messageDelete).toHaveBeenCalledWith("5", { uid: true });
  });

  test.each([
    ["a list", "12,13"],
    ["a closed range", "4:6"],
    ["a mix", "2,4:6,9"],
  ])("deletes %s of UIDs", async (_name, messageIndex) => {
    const client = mockClient({
      mailboxOpen: vi.fn().mockResolvedValue(undefined),
      messageDelete: vi.fn().mockResolvedValue(true),
    });

    await invoke(deleteMessage, { connection, mailbox: "INBOX", messageIndex });

    expect(client.messageDelete).toHaveBeenCalledWith(messageIndex, {
      uid: true,
    });
  });

  test.each([
    ["an open range", "1:*"],
    ["the newest message", "*"],
    ["a list ending in an open range", "3,5:*"],
    ["a zero UID", "0"],
    ["a blank value", " "],
    ["a non-numeric value", "abc"],
  ])("refuses %s before connecting", async (_name, messageIndex) => {
    await expect(
      invoke(deleteMessage, { connection, mailbox: "INBOX", messageIndex }),
    ).rejects.toThrow(
      `Message UID must be one or more UIDs, such as 5, 12,13 or 4:6, and cannot contain *. Received "${messageIndex.trim()}".`,
    );
    expect(createClient).not.toHaveBeenCalled();
  });

  test("fails when the server does not delete the message", async () => {
    const client = mockClient({
      mailboxOpen: vi.fn().mockResolvedValue(undefined),
      messageDelete: vi.fn().mockResolvedValue(false),
    });

    await expect(
      invoke(deleteMessage, {
        connection,
        mailbox: "INBOX",
        messageIndex: "5",
      }),
    ).rejects.toThrow(
      'The server did not delete message 5 in mailbox "INBOX". The UIDs may match no message, or the mailbox may be read-only.',
    );
    expect(client.close).toHaveBeenCalledTimes(1);
  });
});
