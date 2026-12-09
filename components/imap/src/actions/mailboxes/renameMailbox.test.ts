import type { ConnectionDefinition } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient } from "../../client";
import { imapConnection } from "../../connections";
import { renameMailboxExamplePayload } from "../../examplePayloads";
import { renameMailbox } from "./renameMailbox";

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

describe("renameMailbox", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  test("renames the mailbox from path to newPath and closes the client", async () => {
    const client = mockClient({
      mailboxRename: vi
        .fn()
        .mockResolvedValue(renameMailboxExamplePayload.data),
    });

    const { result } = await invoke(renameMailbox, {
      connection,
      path: "Old-Mailbox",
      newPath: "New-Mailbox",
    });

    expect(client.mailboxRename).toHaveBeenCalledWith(
      "Old-Mailbox",
      "New-Mailbox",
    );
    expect(result).toEqual(renameMailboxExamplePayload);
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("surfaces a RENAME failure and still closes the client", async () => {
    const client = mockClient({
      mailboxRename: vi
        .fn()
        .mockRejectedValue(new Error("Mailbox does not exist")),
    });

    await expect(
      invoke(renameMailbox, {
        connection,
        path: "Missing",
        newPath: "New-Mailbox",
      }),
    ).rejects.toThrow("Mailbox does not exist");
    expect(client.close).toHaveBeenCalledTimes(1);
  });
});
