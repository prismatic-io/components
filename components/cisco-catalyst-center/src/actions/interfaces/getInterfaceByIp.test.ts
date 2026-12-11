import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getInterfaceByIpExamplePayload } from "../../examplePayloads/interfaces";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { getInterfaceByIp } from "./getInterfaceByIp";

const IP_ADDRESS = "10.10.20.51";
const PATH = `${INTENT_API_BASE}/interface/ip-address/${IP_ADDRESS}`;

const inputs = { ipAddress: IP_ADDRESS };

describe("getInterfaceByIp", () => {
  afterEach(() => nock.cleanAll());

  test("looks the interfaces up by IP address", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, getInterfaceByIpExamplePayload.data);

    const { result } = await invoke(getInterfaceByIp, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(getInterfaceByIpExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(404, { message: "interface not found" });

    await expect(
      invoke(getInterfaceByIp, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("getInterfaceByIp request construction", () => {
  afterEach(() => nock.cleanAll());

  test("encodes a free-text ipAddress in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get((uri) => uri.startsWith(`${INTENT_API_BASE}/interface/ip-address/`))
      .query(true)
      .reply(200, sent.reply);

    await invoke(getInterfaceByIp, { connection, ipAddress: FREE_TEXT });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/interface/ip-address/${FREE_TEXT_ENCODED}`,
    ]);
  });
});
