import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getNetworkHealthExamplePayload } from "../../examplePayloads/assurance";
import { catalystFixture, queryOf, recordRequest } from "../../testHelpers";
import { getNetworkHealth } from "./getNetworkHealth";

const PATH = `${INTENT_API_BASE}/network-health`;

const inputs = { timestamp: 1735689600000 };

describe("getNetworkHealth", () => {
  afterEach(() => nock.cleanAll());

  test("queries the network health summary at a timestamp", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({ timestamp: "1735689600000" })
      .reply(200, getNetworkHealthExamplePayload.data);

    const { result } = await invoke(getNetworkHealth, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(getNetworkHealthExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(true).reply(500, { message: "internal error" });

    await expect(
      invoke(getNetworkHealth, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("getNetworkHealth request construction", () => {
  afterEach(() => nock.cleanAll());

  test("omits the timestamp query parameter when it is not set", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get(`${INTENT_API_BASE}/network-health`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(getNetworkHealth, { connection, timestamp: undefined });

    expect(sent.requests).toHaveLength(1);
    expect(queryOf(sent.requests[0].uri)).toEqual({});
  });
});
