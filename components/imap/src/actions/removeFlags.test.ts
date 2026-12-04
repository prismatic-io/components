import type { ConnectionDefinition } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient } from "../client";
import { imapConnection } from "../connections";
import { removeFlagsExamplePayload } from "../examplePayloads";
import { removeFlags } from "./removeFlags";

vi.mock("../client", () => ({ createClient: vi.fn() }));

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
});
