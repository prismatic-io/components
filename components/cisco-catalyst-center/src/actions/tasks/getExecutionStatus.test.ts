import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getExecutionStatusExamplePayload } from "../../examplePayloads/tasks";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { getExecutionStatus } from "./getExecutionStatus";

const EXECUTION_ID = "c9d0e1f2-a3b4-4567-8c8d-9e0f1a2b3c4d";
const PATH = `${INTENT_API_BASE}/dnacaap/management/execution-status/${EXECUTION_ID}`;

const inputs = { executionId: EXECUTION_ID };

describe("getExecutionStatus", () => {
  afterEach(() => nock.cleanAll());

  test("resolves an execution ID rather than a task ID", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, getExecutionStatusExamplePayload.data);

    const { result } = await invoke(getExecutionStatus, {
      connection,
      ...inputs,
    });

    expect(result.data).toEqual(getExecutionStatusExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(404, { message: "execution not found" });

    await expect(
      invoke(getExecutionStatus, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("getExecutionStatus request construction", () => {
  afterEach(() => nock.cleanAll());

  test("encodes a free-text executionId in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get((uri) =>
        uri.startsWith(
          `${INTENT_API_BASE}/dnacaap/management/execution-status/`,
        ),
      )
      .query(true)
      .reply(200, sent.reply);

    await invoke(getExecutionStatus, { connection, executionId: FREE_TEXT });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/dnacaap/management/execution-status/${FREE_TEXT_ENCODED}`,
    ]);
  });
});
