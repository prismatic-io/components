import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { listDiscoveryDevicesExamplePayload } from "../../examplePayloads/discovery";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { listDiscoveryDevices } from "./listDiscoveryDevices";

const DISCOVERY_ID = "42";
const PATH = `${INTENT_API_BASE}/discovery/${DISCOVERY_ID}/network-device`;

const inputs = { discoveryId: DISCOVERY_ID };

describe("listDiscoveryDevices", () => {
  afterEach(() => nock.cleanAll());

  test("lists the devices the job found", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, listDiscoveryDevicesExamplePayload.data);

    const { result } = await invoke(listDiscoveryDevices, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(listDiscoveryDevicesExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(404, { message: "discovery not found" });

    await expect(
      invoke(listDiscoveryDevices, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("listDiscoveryDevices request construction", () => {
  afterEach(() => nock.cleanAll());

  test("encodes a free-text discoveryId in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get((uri) => uri.startsWith(`${INTENT_API_BASE}/discovery/`))
      .query(true)
      .reply(200, sent.reply);

    await invoke(listDiscoveryDevices, { connection, discoveryId: FREE_TEXT });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/discovery/${FREE_TEXT_ENCODED}/network-device`,
    ]);
  });
});
