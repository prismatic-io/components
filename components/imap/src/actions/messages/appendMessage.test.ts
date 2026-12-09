import type { ConnectionDefinition } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient } from "../../client";
import { imapConnection } from "../../connections";
import { appendMessageExamplePayload } from "../../examplePayloads";
import { appendMessage } from "./appendMessage";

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

const rawMessage =
  "From: sender@example.com\r\nTo: recipient@example.com\r\nSubject: Weekly report\r\n\r\nThe body of the message is plain text.";

describe("appendMessage", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  test("appends the content as a Buffer to Path and serializes the bigint uidValidity", async () => {
    const client = mockClient({
      append: vi.fn().mockResolvedValue({
        destination: "INBOX",
        uid: 456,
        uidValidity: BigInt("596391842"),
        seq: 61,
      }),
    });

    const { result } = await invoke(appendMessage, {
      connection,
      mailbox: "Ignored",
      path: "INBOX",
      content: rawMessage,
    });

    expect(client.append).toHaveBeenCalledTimes(1);
    const [path, content] = client.append.mock.calls[0];
    expect(path).toBe("INBOX");
    expect(Buffer.isBuffer(content)).toBe(true);
    expect((content as Buffer).toString()).toBe(rawMessage);
    expect(result).toEqual(appendMessageExamplePayload);
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("surfaces an APPEND failure and still closes the client", async () => {
    const client = mockClient({
      append: vi.fn().mockRejectedValue(new Error("Mailbox does not exist")),
    });

    await expect(
      invoke(appendMessage, {
        connection,
        mailbox: "INBOX",
        path: "Missing",
        content: rawMessage,
      }),
    ).rejects.toThrow("Mailbox does not exist");
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("fails when the server does not append the message", async () => {
    const client = mockClient({ append: vi.fn().mockResolvedValue(false) });

    await expect(
      invoke(appendMessage, {
        connection,
        mailbox: "INBOX",
        path: "Archive",
        content: rawMessage,
      }),
    ).rejects.toThrow(
      'The server did not append the message to mailbox "Archive". The mailbox may not exist or may be read-only.',
    );
    expect(client.close).toHaveBeenCalledTimes(1);
  });
});
