import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getInterfaceExamplePayload } from "../../examplePayloads/interfaces";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { getInterface } from "./getInterface";

const INTERFACE_ID = "9f8e7d6c-5b4a-4392-8170-6f5e4d3c2b1a";
const PATH = `${INTENT_API_BASE}/interface/${INTERFACE_ID}`;

const inputs = { interfaceId: INTERFACE_ID };

describe("getInterface", () => {
  afterEach(() => nock.cleanAll());

  test("returns the interface envelope", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, getInterfaceExamplePayload.data);

    const { result } = await invoke(getInterface, { connection, ...inputs });

    expect(result.data).toEqual(getInterfaceExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(404, { message: "interface not found" });

    await expect(
      invoke(getInterface, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("getInterface request construction", () => {
  afterEach(() => nock.cleanAll());

  test("encodes a free-text interfaceId in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get((uri) => uri.startsWith(`${INTENT_API_BASE}/interface/`))
      .query(true)
      .reply(200, sent.reply);

    await invoke(getInterface, { connection, interfaceId: FREE_TEXT });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/interface/${FREE_TEXT_ENCODED}`,
    ]);
  });
});
