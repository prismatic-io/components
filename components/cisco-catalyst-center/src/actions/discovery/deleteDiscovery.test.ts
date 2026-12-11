import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { deleteDiscoveryExamplePayload } from "../../examplePayloads/discovery";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { deleteDiscovery } from "./deleteDiscovery";

const DISCOVERY_ID = "42";
const PATH = `${INTENT_API_BASE}/discovery/${DISCOVERY_ID}`;

const inputs = { discoveryId: DISCOVERY_ID };

describe("deleteDiscovery", () => {
  afterEach(() => nock.cleanAll());

  test("deletes the job by its numeric identifier", async () => {
    const { connection, scope } = catalystFixture();
    scope.delete(PATH).reply(200, deleteDiscoveryExamplePayload.data);

    const { result } = await invoke(deleteDiscovery, { connection, ...inputs });

    expect(result.data).toEqual(deleteDiscoveryExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.delete(PATH).reply(404, { message: "discovery not found" });

    await expect(
      invoke(deleteDiscovery, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("deleteDiscovery request construction", () => {
  afterEach(() => nock.cleanAll());

  test("encodes a free-text discoveryId in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .delete((uri) => uri.startsWith(`${INTENT_API_BASE}/discovery/`))
      .query(true)
      .reply(200, sent.reply);

    await invoke(deleteDiscovery, { connection, discoveryId: FREE_TEXT });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/discovery/${FREE_TEXT_ENCODED}`,
    ]);
  });
});
