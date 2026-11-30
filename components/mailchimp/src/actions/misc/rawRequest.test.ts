import { invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { getWebhookExamplePayload } from "../../examplePayloads";
import {
  API_HOST,
  SECRETS,
  apiKeyConnection,
  captureConsoleLog,
} from "../../testHelpers";
import rawRequest from "./rawRequest";

describe("rawRequest debug logging", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("logs the request without the credential when debug is on", async () => {
    const scope = nock(API_HOST)
      .get("/3.0/lists/list123/webhooks/f4c8b5d2e3")
      .reply(200, getWebhookExamplePayload.data);

    const log = captureConsoleLog();
    let data: unknown;
    try {
      ({
        result: { data },
      } = await invoke(
        rawRequest,
        {
          connection: apiKeyConnection,
          method: "GET",
          url: "/lists/list123/webhooks/f4c8b5d2e3",
          data: undefined,
          formData: undefined,
          fileData: undefined,
          fileDataFileNames: undefined,
          queryParams: undefined,
          headers: undefined,
          responseType: "json",
          timeout: undefined,
          retryDelayMS: 0,
          retryAllErrors: false,
          maxRetries: 0,
          useExponentialBackoff: false,
        },
        {
          debug: {
            enabled: true,
            timeElapsed: { mark: () => {}, measure: () => {} },
            memoryUsage: () => {},
            results: {
              timeElapsed: { marks: {}, measurements: {} },
              memoryUsage: [],
              allowedMemory: 0,
            },
          },
        },
      ));
    } finally {
      log.restore();
    }

    expect(scope.isDone()).toBe(true);
    expect(data).toEqual(getWebhookExamplePayload.data);
    expect(log.lines.length).toBeGreaterThan(0);
    for (const secret of SECRETS) {
      expect(log.lines.join("\n")).not.toContain(secret);
    }
  });

  test("forwards caller headers alongside the connection's Basic auth", async () => {
    const scope = nock(API_HOST, {
      reqheaders: {
        authorization: `Basic ${SECRETS[2]}`,
        "x-custom-header": "custom-value",
      },
    })
      .get("/3.0/lists/list123/webhooks/f4c8b5d2e3")
      .reply(200, getWebhookExamplePayload.data);

    const {
      result: { data },
    } = await invoke(rawRequest, {
      connection: apiKeyConnection,
      method: "GET",
      url: "/lists/list123/webhooks/f4c8b5d2e3",
      data: undefined,
      formData: undefined,
      fileData: undefined,
      fileDataFileNames: undefined,
      queryParams: undefined,
      headers: [{ key: "X-Custom-Header", value: "custom-value" }],
      responseType: "json",
      timeout: undefined,
      retryDelayMS: 0,
      retryAllErrors: false,
      maxRetries: 0,
      useExponentialBackoff: false,
    });

    expect(scope.isDone()).toBe(true);
    expect(data).toEqual(getWebhookExamplePayload.data);
  });
});
