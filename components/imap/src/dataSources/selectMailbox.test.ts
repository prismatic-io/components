import type { ConnectionDefinition } from "@prismatic-io/spectral";
import {
  createConnection,
  invokeDataSource,
} from "@prismatic-io/spectral/testing";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createClient } from "../client";
import { imapConnection } from "../connections";
import { listMailboxesExamplePayload } from "../examplePayloads";
import dataSources from ".";
import { selectMailbox } from "./selectMailbox";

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

const mockClient = (list: ReturnType<typeof vi.fn>) => {
  const client = {
    connect: vi.fn().mockResolvedValue(undefined),
    list,
    close: vi.fn(),
  };
  vi.mocked(createClient).mockReturnValue(
    client as unknown as ReturnType<typeof createClient>,
  );
  return client;
};

describe("selectMailbox data source", () => {
  test("stays registered under the published key listMailboxes", () => {
    expect(dataSources).toEqual({ listMailboxes: selectMailbox });
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  test("returns one { key: path, label: name } element per mailbox", async () => {
    const client = mockClient(
      vi.fn().mockResolvedValue([
        ...listMailboxesExamplePayload.data,
        {
          ...listMailboxesExamplePayload.data[0],
          path: "INBOX/Archive",
          name: "Archive",
        },
      ]),
    );

    const { result } = await invokeDataSource(selectMailbox, { connection });

    expect(result).toEqual([
      { key: "Drafts", label: "Drafts" },
      { key: "INBOX", label: "INBOX" },
      { key: "Sent", label: "Sent" },
      { key: "INBOX/Archive", label: "Archive" },
    ]);
    expect(client.close).toHaveBeenCalledTimes(1);
  });

  test("returns an empty array when the server lists no mailboxes", async () => {
    const client = mockClient(vi.fn().mockResolvedValue([]));

    const { result } = await invokeDataSource(selectMailbox, { connection });

    expect(result).toEqual([]);
    expect(client.close).toHaveBeenCalledTimes(1);
  });
});
