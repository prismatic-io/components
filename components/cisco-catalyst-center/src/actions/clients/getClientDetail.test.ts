import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getClientDetailExamplePayload } from "../../examplePayloads/clients";
import { catalystFixture, queryOf, recordRequest } from "../../testHelpers";
import { getClientDetail } from "./getClientDetail";

const MAC_ADDRESS = "f8:7b:20:67:62:80";
const PATH = `${INTENT_API_BASE}/client-detail`;

const inputs = { macAddress: MAC_ADDRESS, timestamp: 1735689600000 };

describe("getClientDetail", () => {
  afterEach(() => nock.cleanAll());

  test("queries by MAC address and timestamp", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .get(PATH)
      .query({ macAddress: MAC_ADDRESS, timestamp: "1735689600000" })
      .reply(200, getClientDetailExamplePayload.data);

    const { result } = await invoke(getClientDetail, { connection, ...inputs });

    expect(result.data).toEqual(getClientDetailExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).query(true).reply(404, { message: "client not found" });

    await expect(
      invoke(getClientDetail, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("getClientDetail request construction", () => {
  afterEach(() => nock.cleanAll());

  test("omits the timestamp query parameter when it is not set", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get(`${INTENT_API_BASE}/client-detail`)
      .query(true)
      .reply(200, sent.reply);

    await invoke(getClientDetail, {
      connection,
      macAddress: "f8:7b:20:67:62:80",
      timestamp: undefined,
    });

    expect(sent.requests).toHaveLength(1);
    expect(queryOf(sent.requests[0].uri)).toEqual({
      macAddress: "f8:7b:20:67:62:80",
    });
  });
});
