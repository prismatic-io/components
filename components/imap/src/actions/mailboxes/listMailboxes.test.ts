import type { ConnectionDefinition } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient } from "../../client";
import { imapConnection } from "../../connections";
import { listMailboxesExamplePayload } from "../../examplePayloads";
import { listMailboxes } from "./listMailboxes";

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

describe("listMailboxes", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  test("returns the mailboxes the client lists, flags as an array, and closes the client", async () => {
    const client = mockClient({
      list: vi.fn().mockResolvedValue(
        listMailboxesExamplePayload.data.map((mailbox) => ({
          ...mailbox,
          flags: new Set(mailbox.flags),
        })),
      ),
    });

    const { result } = await invoke(listMailboxes, { connection });

    expect(client.connect).toHaveBeenCalledTimes(1);
    expect(client.list).toHaveBeenCalledWith();
    expect(result).toEqual(listMailboxesExamplePayload);
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("surfaces a LIST failure and still closes the client", async () => {
    const client = mockClient({
      list: vi.fn().mockRejectedValue(new Error("Command failed")),
    });

    await expect(invoke(listMailboxes, { connection })).rejects.toThrow(
      "Command failed",
    );
    expect(client.close).toHaveBeenCalledTimes(1);
  });
});
