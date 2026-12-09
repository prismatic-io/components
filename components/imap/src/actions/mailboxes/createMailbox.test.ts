import type { ConnectionDefinition } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient } from "../../client";
import { imapConnection } from "../../connections";
import { createMailboxExamplePayload } from "../../examplePayloads";
import { createMailbox } from "./createMailbox";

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

describe("createMailbox", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  test("creates the mailbox at the path and closes the client", async () => {
    const client = mockClient({
      mailboxCreate: vi
        .fn()
        .mockResolvedValue(createMailboxExamplePayload.data),
    });

    const { result } = await invoke(createMailbox, {
      connection,
      path: "New-Mailbox",
    });

    expect(client.mailboxCreate).toHaveBeenCalledWith("New-Mailbox");
    expect(result).toEqual(createMailboxExamplePayload);
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("surfaces a CREATE failure and still closes the client", async () => {
    const client = mockClient({
      mailboxCreate: vi.fn().mockRejectedValue(new Error("Mailbox exists")),
    });

    await expect(
      invoke(createMailbox, { connection, path: "New-Mailbox" }),
    ).rejects.toThrow("Mailbox exists");
    expect(client.close).toHaveBeenCalledTimes(1);
  });
});
