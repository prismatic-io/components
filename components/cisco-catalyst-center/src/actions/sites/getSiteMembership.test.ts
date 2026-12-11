import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getSiteMembershipExamplePayload } from "../../examplePayloads/sites";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { getSiteMembership } from "./getSiteMembership";

const SITE_ID = "a1b2c3d4-e5f6-4708-9a0b-1c2d3e4f5a6b";
const PATH = `${INTENT_API_BASE}/membership/${SITE_ID}`;

const inputs = { siteId: SITE_ID };

describe("getSiteMembership", () => {
  afterEach(() => nock.cleanAll());

  test("returns the membership record unwrapped", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, getSiteMembershipExamplePayload.data);

    const { result } = await invoke(getSiteMembership, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(getSiteMembershipExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(404, { message: "site not found" });

    await expect(
      invoke(getSiteMembership, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("getSiteMembership request construction", () => {
  afterEach(() => nock.cleanAll());

  test("encodes a free-text siteId in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get((uri) => uri.startsWith(`${INTENT_API_BASE}/membership/`))
      .query(true)
      .reply(200, sent.reply);

    await invoke(getSiteMembership, { connection, siteId: FREE_TEXT });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/membership/${FREE_TEXT_ENCODED}`,
    ]);
  });
});
