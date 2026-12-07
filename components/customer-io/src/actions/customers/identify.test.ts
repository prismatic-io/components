import { createConnection } from "@prismatic-io/spectral/testing";
import { TrackClient } from "customerio-node";
import { afterEach, describe, expect, test, vi } from "vitest";
import { apiKeyConnection } from "../../connections";
import { cleanOptionalKeyValueList } from "../../utils/clean";
import { identify } from "./identify";

const connection = createConnection(apiKeyConnection, {
  apiKey: "test-api-key",
  siteId: "test-site-id",
});

const context = { debug: { enabled: false } } as never;

afterEach(() => vi.restoreAllMocks());

describe("Identify with Customer Data left empty", () => {
  test.each([[undefined], [[]]])("passes no data for %j", async (raw) => {
    const identifySpy = vi
      .spyOn(TrackClient.prototype, "identify")
      .mockResolvedValue({} as never);

    await identify.perform(context, {
      cioConnection: connection,
      region: "US",
      id: "cust-1",
      customerData: cleanOptionalKeyValueList(raw),
    } as never);

    expect(identifySpy).toHaveBeenCalledWith("cust-1", undefined);
  });

  test("the SDK turns no data into an empty JSON body", async () => {
    const client = new TrackClient("site", "key");
    const request = vi
      .spyOn(client.request, "put")
      .mockResolvedValue({} as never);

    await client.identify("cust-1", undefined);

    expect(request).toHaveBeenCalledWith(
      expect.stringContaining("/customers/cust-1"),
      {},
    );
  });
});
