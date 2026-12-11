import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getClientHealthExamplePayload } from "../../examplePayloads/clients";
import { catalystFixture, queryOf, recordRequest } from "../../testHelpers";
import { getClientHealth } from "./getClientHealth";

const PATH = `${INTENT_API_BASE}/client-health`;

const inputs = { timestamp: 1735689600000 };

describe("getClientHealth", () => {
  afterEach(() => nock.cleanAll());

  test("queries the client health summary at a timestamp", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({ timestamp: "1735689600000" })
      .reply(200, getClientHealthExamplePayload.data);

    const { result } = await invoke(getClientHealth, { connection, ...inputs });

    expect(result.data).toEqual(getClientHealthExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(true).reply(500, { message: "internal error" });

    await expect(
      invoke(getClientHealth, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("getClientHealth request construction", () => {
  afterEach(() => nock.cleanAll());

  test("omits the timestamp query parameter when it is not set", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get(`${INTENT_API_BASE}/client-health`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(getClientHealth, { connection, timestamp: undefined });

    expect(sent.requests).toHaveLength(1);
    expect(queryOf(sent.requests[0].uri)).toEqual({});
  });
});
