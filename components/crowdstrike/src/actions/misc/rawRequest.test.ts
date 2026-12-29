import { invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { FALCON_BASE, testConnection } from "../../testHelpers";
import { rawRequest } from "./rawRequest";
import { getHostDetailsExamplePayload } from "../../examplePayloads/hosts";

const deviceExample = getHostDetailsExamplePayload.data
  .resources?.[0] as Record<string, string>;

const QUERY_PATH = "/devices/queries/devices/v1";

afterEach(() => {
  nock.cleanAll();
});

describe("rawRequest", () => {
  test("forwards the method, path, and headers, returning the response untouched", async () => {
    const body = {
      resources: [deviceExample.device_id],
      meta: { pagination: { offset: 0, limit: 1, total: 1 } },
    };
    let receivedHeaders: Record<string, unknown> = {};
    let receivedQuery: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query((actual) => {
        receivedQuery = actual as Record<string, string>;
        return true;
      })
      .reply(function () {
        receivedHeaders = this.req.headers as Record<string, string>;
        return [200, body];
      });

    const { result } = await invoke(rawRequest, {
      connection: testConnection,
      url: QUERY_PATH,
      method: "GET",
      data: undefined,
      formData: [],
      fileData: [],
      fileDataFileNames: {},
      queryParams: [{ key: "limit", value: "1" }],
      headers: [{ key: "X-Trace-Id", value: "trace-123" }],
      responseType: "json",
      timeout: 0,
      retryDelayMS: 0,
      retryAllErrors: false,
      maxRetries: 0,
      useExponentialBackoff: false,
    });

    expect(receivedQuery).toEqual({ limit: "1" });
    expect(receivedHeaders["x-trace-id"]).toBe("trace-123");
    expect(receivedHeaders.authorization).toBe("Bearer test-access-token");
    expect(result.data).toEqual(body);
  });

  test("sends no query string and no extra headers when every optional input is omitted", async () => {
    let receivedHeaders: Record<string, unknown> = {};
    let receivedQuery: Record<string, string> = {};

    nock(FALCON_BASE)
      .get(QUERY_PATH)
      .query((actual) => {
        receivedQuery = actual as Record<string, string>;
        return true;
      })
      .reply(function () {
        receivedHeaders = this.req.headers as Record<string, string>;
        return [200, { resources: [] }];
      });

    await invoke(rawRequest, {
      connection: testConnection,
      url: QUERY_PATH,
      method: "GET",
      data: undefined,
      formData: [],
      fileData: [],
      fileDataFileNames: {},
      queryParams: [],
      headers: [],
      responseType: "json",
      timeout: 0,
      retryDelayMS: 0,
      retryAllErrors: false,
      maxRetries: 0,
      useExponentialBackoff: false,
    });

    expect(receivedQuery).toEqual({});
    expect(receivedHeaders["x-trace-id"]).toBeUndefined();
    expect(receivedHeaders.authorization).toBe("Bearer test-access-token");
  });
});
