import type { ConnectionDefinition } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient } from "../../client";
import { imapConnection } from "../../connections";
import { copyMessageExamplePayload } from "../../examplePayloads";
import { copyMessage } from "./copyMessage";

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

describe("copyMessage", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  test("copies by UID into the destination and stringifies uidValidity", async () => {
    const client = mockClient({
      mailboxOpen: vi.fn().mockResolvedValue(undefined),
      messageCopy: vi.fn().mockResolvedValue({
        ...copyMessageExamplePayload.data,
        uidMap: new Map([[1, 2]]),
        uidValidity: BigInt("596391920"),
      }),
    });

    const { result } = await invoke(copyMessage, {
      connection,
      mailbox: "My-Source-Mailbox",
      range: "1",
      path: "My-Destination-Mailbox",
    });

    expect(client.mailboxOpen).toHaveBeenCalledWith("My-Source-Mailbox");
    expect(client.messageCopy).toHaveBeenCalledWith(
      "1",
      "My-Destination-Mailbox",
      { uid: true },
    );
    expect(result).toEqual(copyMessageExamplePayload);
    expect(result).toEqual({
      data: expect.objectContaining({ uidMap: { "1": 2 } }),
    });
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("leaves uidValidity and uidMap undefined when the server has no UIDPLUS", async () => {
    mockClient({
      mailboxOpen: vi.fn().mockResolvedValue(undefined),
      messageCopy: vi.fn().mockResolvedValue({
        path: "My-Source-Mailbox",
        destination: "My-Destination-Mailbox",
      }),
    });

    const { result } = await invoke(copyMessage, {
      connection,
      mailbox: "My-Source-Mailbox",
      range: "1",
      path: "My-Destination-Mailbox",
    });

    const data = (result as { data: Record<string, unknown> }).data;
    expect(data.uidValidity).toBeUndefined();
    expect(data.uidMap).toBeUndefined();
  });

  test("throws its own error when the copy resolves falsy and closes the client", async () => {
    const client = mockClient({
      mailboxOpen: vi.fn().mockResolvedValue(undefined),
      messageCopy: vi.fn().mockResolvedValue(false),
    });

    await expect(
      invoke(copyMessage, {
        connection,
        mailbox: "INBOX",
        range: "999",
        path: "Missing",
      }),
    ).rejects.toThrow(
      "An error occurred copying the message. Check that the UIDs exist in the source mailbox and that the destination mailbox exists.",
    );
    expect(client.close).toHaveBeenCalledTimes(1);
  });
});
