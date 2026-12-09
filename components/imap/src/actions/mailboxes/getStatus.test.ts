import type { ConnectionDefinition } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient } from "../../client";
import { imapConnection } from "../../connections";
import { getStatusExamplePayload } from "../../examplePayloads";
import { getStatus } from "./getStatus";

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

describe("getStatus", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  test("requests every status field and serializes bigint values as strings", async () => {
    const client = mockClient({
      status: vi.fn().mockResolvedValue({
        path: "INBOX",
        highestModseq: BigInt("10914782"),
        messages: 61,
        recent: 0,
        uidNext: 76791,
        uidValidity: BigInt("596391842"),
        unseen: 41,
      }),
    });

    const { result } = await invoke(getStatus, {
      connection,
      mailbox: "INBOX",
    });

    expect(client.status).toHaveBeenCalledWith("INBOX", {
      unseen: true,
      messages: true,
      highestModseq: true,
      recent: true,
      uidNext: true,
      uidValidity: true,
    });
    expect(result).toEqual(getStatusExamplePayload);
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("throws when the server refuses STATUS, as the trigger does", async () => {
    const client = mockClient({ status: vi.fn().mockResolvedValue(false) });

    await expect(
      invoke(getStatus, { connection, mailbox: "Missing" }),
    ).rejects.toThrow('Could not read the status of mailbox "Missing".');
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("surfaces a STATUS failure and still closes the client", async () => {
    const client = mockClient({
      status: vi.fn().mockRejectedValue(new Error("Mailbox does not exist")),
    });

    await expect(
      invoke(getStatus, { connection, mailbox: "Missing" }),
    ).rejects.toThrow("Mailbox does not exist");
    expect(client.close).toHaveBeenCalledTimes(1);
  });
});
