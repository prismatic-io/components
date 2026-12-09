import { Readable } from "node:stream";
import type { ConnectionDefinition } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient } from "../../client";
import { imapConnection } from "../../connections";
import { downloadMessage } from "./downloadMessage";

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

const mockClient = (downloadResult: unknown) => {
  const client = {
    connect: vi.fn().mockResolvedValue(undefined),
    getMailboxLock: vi.fn().mockResolvedValue({ release: vi.fn() }),
    download: vi.fn().mockResolvedValue(downloadResult),
    close: vi.fn(),
  };
  vi.mocked(createClient).mockReturnValue(
    client as unknown as ReturnType<typeof createClient>,
  );
  return client;
};

describe("downloadMessage", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  test("is a read: safe to run inline, with no example perform", () => {
    expect(downloadMessage.performSafety).toBe("safe");
    expect(downloadMessage.examplePerform).toBeUndefined();
  });

  test("parses the downloaded message and returns it with the download meta", async () => {
    const meta = { expectedSize: 172, contentType: "message/rfc822" };
    const rawMessage = [
      "From: Sender <sender@example.com>",
      "To: Recipient <recipient@example.com>",
      "Subject: Example Subject",
      "Message-ID: <example-1@example.com>",
      "Content-Type: text/plain; charset=utf-8",
      "",
      "This is the plain text body of the email.",
      "",
    ].join("\r\n");
    const client = mockClient({
      meta,
      content: Readable.from([Buffer.from(rawMessage)]),
    });

    const { result } = await invoke(downloadMessage, {
      connection,
      mailbox: "INBOX",
      messageIndex: "5",
    });

    expect(client.getMailboxLock).toHaveBeenCalledWith("INBOX", {
      readOnly: true,
    });
    expect(client.download).toHaveBeenCalledWith("5", "", { uid: true });
    const { data } = result as {
      data: {
        meta: unknown;
        message: {
          headers: Record<string, unknown>;
          attachments: unknown[];
          attachmentsMetadata: unknown[];
          text?: string;
          html: string | false;
        };
      };
    };
    expect(data.meta).toEqual(meta);
    expect(data.message.headers.subject).toBe("Example Subject");
    expect(data.message.headers["message-id"]).toBe("<example-1@example.com>");
    expect(data.message.headers.from).toMatchObject({
      value: [{ address: "sender@example.com", name: "Sender" }],
    });
    expect(data.message.text).toBe(
      "This is the plain text body of the email.\n",
    );
    expect(data.message.html).toBe(false);
    expect(data.message.attachments).toEqual([]);
    expect(data.message.attachmentsMetadata).toEqual([]);
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("returns each attachment's headers as a plain object", async () => {
    const rawMessage = [
      "From: sender@example.com",
      "Subject: With attachment",
      'Content-Type: multipart/mixed; boundary="b1"',
      "",
      "--b1",
      "Content-Type: text/plain",
      "",
      "Body",
      "--b1",
      'Content-Type: text/plain; name="a.txt"',
      'Content-Disposition: attachment; filename="a.txt"',
      "Content-Transfer-Encoding: base64",
      "",
      "aGVsbG8=",
      "--b1--",
      "",
    ].join("\r\n");
    mockClient({
      meta: { contentType: "message/rfc822" },
      content: Readable.from([Buffer.from(rawMessage)]),
    });

    const { result } = await invoke(downloadMessage, {
      connection,
      mailbox: "INBOX",
      messageIndex: "5",
    });

    const { data } = result as {
      data: { message: { attachmentsMetadata: { headers: unknown }[] } };
    };
    const { headers } = data.message.attachmentsMetadata[0];
    expect(headers).not.toBeInstanceOf(Map);
    expect(JSON.parse(JSON.stringify(headers))).toMatchObject({
      "content-type": { value: "text/plain", params: { name: "a.txt" } },
      "content-transfer-encoding": "base64",
    });
  });

  test("throws a clear error and closes the client when the message is not found", async () => {
    const client = mockClient({});

    await expect(
      invoke(downloadMessage, {
        connection,
        mailbox: "INBOX",
        messageIndex: "4242",
      }),
    ).rejects.toThrow("Message 4242 was not found in mailbox INBOX.");

    expect(client.download).toHaveBeenCalledWith("4242", "", { uid: true });
    expect(client.close).toHaveBeenCalledTimes(1);
  });
});
