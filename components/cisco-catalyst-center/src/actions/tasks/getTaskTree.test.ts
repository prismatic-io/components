import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { INTENT_API_BASE } from "../../constants";
import { getTaskTreeExamplePayload } from "../../examplePayloads/tasks";
import {
  catalystFixture,
  FREE_TEXT,
  FREE_TEXT_ENCODED,
  recordRequest,
} from "../../testHelpers";
import { getTaskTree } from "./getTaskTree";

const TASK_ID = "e5f6a7b8-c9d0-4123-8e4f-5a6b7c8d9e0f";
const PATH = `${INTENT_API_BASE}/task/${TASK_ID}/tree`;

const inputs = { taskId: TASK_ID };

describe("getTaskTree", () => {
  afterEach(() => nock.cleanAll());

  test("returns the task and its subtasks", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(200, getTaskTreeExamplePayload.data);

    const { result } = await invoke(getTaskTree, { connection, ...inputs });

    expect(result.data).toEqual(getTaskTreeExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });

  test("surfaces an error response", async () => {
    const { connection, scope } = catalystFixture();
    scope.get(PATH).reply(404, { message: "task not found" });

    await expect(
      invoke(getTaskTree, { connection, ...inputs }),
    ).rejects.toThrow();
  });
});

describe("getTaskTree request construction", () => {
  afterEach(() => nock.cleanAll());

  test("encodes a free-text taskId in the request path", async () => {
    const { connection, scope } = catalystFixture();
    const sent = recordRequest({});
    scope
      .get((uri) => uri.startsWith(`${INTENT_API_BASE}/task/`))
      .query(true)
      .reply(200, sent.reply);

    await invoke(getTaskTree, { connection, taskId: FREE_TEXT });

    expect(sent.requests.map((request) => request.uri.split("?")[0])).toEqual([
      `${INTENT_API_BASE}/task/${FREE_TEXT_ENCODED}/tree`,
    ]);
  });
});
