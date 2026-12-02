import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, expect, test } from "vitest";
import { apiKey } from "../../connections";
import { CURRENT_API_VERSION } from "../../constants";
import { genericRequest } from "./genericRequest";

const BASE = "https://api.monday.com";
const connection = createConnection(apiKey, { apiKey: "test-key" });
const query = "query ($id: ID!, $limit: Int) { boards(ids: [$id]) { id } }";
const response = { boards: [{ id: "1" }] };

afterEach(() => nock.cleanAll());

const captureRequest = () => {
  const captured: {
    body?: unknown;
    headers: Record<string, string | string[] | undefined>;
  } = { headers: {} };
  nock(BASE)
    .post("/v2", (b) => {
      captured.body = b;
      return true;
    })
    .reply(function () {
      captured.headers = this.req.headers;
      return [200, { data: response }];
    });
  return captured;
};

test("forwards the merged variables, headers and API version, and returns data untouched", async () => {
  const captured = captureRequest();

  const { result } = await invoke(genericRequest, {
    connection,
    query,
    variables: { id: "1", limit: 5 },
    variablesObject: { limit: 10, extra: true },
    apiVersion: "2020-01",
  });

  expect(result).toEqual({ data: response });
  expect(captured.body).toEqual({
    query,
    variables: { id: "1", limit: 10, extra: true },
  });
  expect(captured.headers.authorization).toBe("Bearer test-key");
  expect(captured.headers["api-version"]).toBe("2020-01");
});

test("sends the default API version when API Version is left empty", async () => {
  const captured = captureRequest();

  await invoke(genericRequest, {
    connection,
    query,
    variables: {},
    variablesObject: {},
    apiVersion: undefined,
  });

  expect(captured.headers["api-version"]).toBe(CURRENT_API_VERSION);
});
