import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { assignDevicesToSiteExamplePayload } from "../../examplePayloads/sites";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { assignDevicesToSite } from "./assignDevicesToSite";

const SITE_ID = "a1b2c3d4-e5f6-4708-9a0b-1c2d3e4f5a6b";
const PATH = `${INTENT_API_BASE}/assign-device-to-site/${SITE_ID}/device`;

const inputs = { siteId: SITE_ID, deviceIps: ["10.10.20.51", "10.10.20.52"] };

describe("assignDevicesToSite", () => {
  afterEach(() => nock.cleanAll());

  test("reshapes the address list into the device objects the endpoint expects", async () => {
    const { connection, scope } = catalystFixture();
    scope
      .post(PATH, { device: [{ ip: "10.10.20.51" }, { ip: "10.10.20.52" }] })
      .reply(200, assignDevicesToSiteExamplePayload.data);

    const { result } = await invoke(assignDevicesToSite, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(assignDevicesToSiteExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.post(PATH).reply(400, { message: "invalid device address" });

    await expect(
      invoke(assignDevicesToSite, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("assignDevicesToSite request construction", () => {
  afterEach(() => nock.cleanAll());

  test("encodes a free-text siteId in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .post((uri) =>
        uri.startsWith(`${INTENT_API_BASE}/assign-device-to-site/`),
      )
      .query(true)
      .reply(200, sent.reply);

    await invoke(assignDevicesToSite, {
      connection,
      siteId: FREE_TEXT,
      deviceIps: ["10.10.20.51"],
    });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/assign-device-to-site/${FREE_TEXT_ENCODED}/device`,
    ]);
  });
});

describe("assignDevicesToSite empty list", () => {
  afterEach(() => nock.cleanAll());

  test.each([
    [[]],
    [undefined],
  ])("refuses Device IP Addresses of %j before contacting the appliance", async (empty) => {
    const { connection, scope } = catalystFixture();

    await expect(
      invoke(assignDevicesToSite, {
        connection,
        siteId: SITE_ID,
        deviceIps: empty as never,
      }),
    ).rejects.toThrow("Device IP Addresses must contain at least one value.");

    expect(scope.isDone()).toBe(false);
  });
});
