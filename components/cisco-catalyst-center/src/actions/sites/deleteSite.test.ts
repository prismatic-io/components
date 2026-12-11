import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { deleteSiteExamplePayload } from "../../examplePayloads/sites";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { deleteSite } from "./deleteSite";

const SITE_ID = "a1b2c3d4-e5f6-4708-9a0b-1c2d3e4f5a6b";
const PATH = `${INTENT_API_BASE}/site/${SITE_ID}`;

const inputs = { siteId: SITE_ID };

describe("deleteSite", () => {
  afterEach(() => nock.cleanAll());

  test("deletes the site by UUID", async () => {
    const { connection, scope } = catalystFixture();
    scope.delete(PATH).reply(200, deleteSiteExamplePayload.data);

    const { result } = await invoke(deleteSite, { connection, ...inputs });

    expect(result.data).toEqual(deleteSiteExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.delete(PATH).reply(404, { message: "site not found" });

    await expect(
      invoke(deleteSite, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("deleteSite request construction", () => {
  afterEach(() => nock.cleanAll());

  test("encodes a free-text siteId in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .delete((uri) => uri.startsWith(`${INTENT_API_BASE}/site/`))
      .query(true)
      .reply(200, sent.reply);

    await invoke(deleteSite, { connection, siteId: FREE_TEXT });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/site/${FREE_TEXT_ENCODED}`,
    ]);
  });
});
