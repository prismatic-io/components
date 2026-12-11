import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getPathTraceExamplePayload } from "../../examplePayloads/pathTrace";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { getPathTrace } from "./getPathTrace";

const FLOW_ANALYSIS_ID = "b8c9d0e1-f2a3-4456-8b7c-8d9e0f1a2b3c";
const PATH = `${INTENT_API_BASE}/flow-analysis/${FLOW_ANALYSIS_ID}`;

const inputs = { flowAnalysisId: FLOW_ANALYSIS_ID };

describe("getPathTrace", () => {
  afterEach(() => nock.cleanAll());

  test("returns the completed trace and its hops", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, getPathTraceExamplePayload.data);

    const { result } = await invoke(getPathTrace, { connection, ...inputs });

    expect(result.data).toEqual(getPathTraceExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(404, { message: "trace not found" });

    await expect(
      invoke(getPathTrace, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("getPathTrace request construction", () => {
  afterEach(() => nock.cleanAll());

  test("encodes a free-text flowAnalysisId in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get((uri) => uri.startsWith(`${INTENT_API_BASE}/flow-analysis/`))
      .query(true)
      .reply(200, sent.reply);

    await invoke(getPathTrace, { connection, flowAnalysisId: FREE_TEXT });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/flow-analysis/${FREE_TEXT_ENCODED}`,
    ]);
  });
});
