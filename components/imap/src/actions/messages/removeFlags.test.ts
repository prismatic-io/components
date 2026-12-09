import type { ConnectionDefinition } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient } from "../../client";
import { imapConnection } from "../../connections";
import { removeFlagsExamplePayload } from "../../examplePayloads";
import { removeFlags } from "./removeFlags";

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

describe("removeFlags", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  test("opens the mailbox, removes the flags by UID and closes the client", async () => {
    const client = mockClient({
      mailboxOpen: vi.fn().mockResolvedValue(undefined),
      messageFlagsRemove: vi
        .fn()
        .mockResolvedValue(removeFlagsExamplePayload.data),
    });

    const { result } = await invoke(removeFlags, {
      connection,
      mailbox: "INBOX",
      range: "1,2,4:6",
      flags: ["\\Seen", "\\Flagged"],
    });

    expect(client.mailboxOpen).toHaveBeenCalledWith("INBOX");
    expect(client.messageFlagsRemove).toHaveBeenCalledWith(
      "1,2,4:6",
      ["\\Seen", "\\Flagged"],
      { uid: true },
    );
    expect(client.mailboxOpen.mock.invocationCallOrder[0]).toBeLessThan(
      client.messageFlagsRemove.mock.invocationCallOrder[0],
    );
    expect(result).toEqual(removeFlagsExamplePayload);
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("surfaces a mailbox open failure without removing flags and closes the client", async () => {
    const client = mockClient({
      mailboxOpen: vi
        .fn()
        .mockRejectedValue(new Error("Mailbox does not exist")),
      messageFlagsRemove: vi.fn(),
    });

    await expect(
      invoke(removeFlags, {
        connection,
        mailbox: "Missing",
        range: "1",
        flags: ["\\Seen"],
      }),
    ).rejects.toThrow("Mailbox does not exist");
    expect(client.messageFlagsRemove).not.toHaveBeenCalled();
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("removes a flag the mailbox does not list in PERMANENTFLAGS", async () => {
    const client = mockClient({
      mailbox: { path: "INBOX", permanentFlags: new Set(["\\Seen"]) },
      mailboxOpen: vi.fn().mockResolvedValue(undefined),
      messageFlagsRemove: vi.fn().mockResolvedValue(true),
    });

    const { result } = await invoke(removeFlags, {
      connection,
      mailbox: "INBOX",
      range: "1",
      flags: ["Project-X"],
    });

    expect(client.messageFlagsRemove).toHaveBeenCalledWith("1", ["Project-X"], {
      uid: true,
    });
    expect(result).toEqual({ data: true });
  });

  test("refuses a flag that is not a valid IMAP flag before connecting", async () => {
    await expect(
      invoke(removeFlags, {
        connection,
        mailbox: "INBOX",
        range: "1",
        flags: ["\\Seen", "Project X"],
      }),
    ).rejects.toThrow(
      "These flags are not valid IMAP flags or cannot be changed, so the server would not receive them: Project X.",
    );
    expect(createClient).not.toHaveBeenCalled();
  });

  test("fails when the server does not apply the change", async () => {
    const client = mockClient({
      mailboxOpen: vi.fn().mockResolvedValue(undefined),
      messageFlagsRemove: vi.fn().mockResolvedValue(false),
    });

    await expect(
      invoke(removeFlags, {
        connection,
        mailbox: "INBOX",
        range: "1:3",
        flags: ["\\Seen"],
      }),
    ).rejects.toThrow(
      'The server did not remove the flags from range "1:3" in mailbox "INBOX". The range may match no message, or the mailbox may be read-only.',
    );
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("refuses a list with no flag before connecting", async () => {
    await expect(
      invoke(removeFlags, {
        connection,
        mailbox: "INBOX",
        range: "1",
        flags: [" "],
      }),
    ).rejects.toThrow("Flags must contain at least one flag, such as \\Seen.");
    expect(createClient).not.toHaveBeenCalled();
  });
});
