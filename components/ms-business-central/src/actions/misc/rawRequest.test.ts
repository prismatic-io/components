import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { listCustomersExamplePayload } from "../../examplePayloads";
import { rawRequest } from "./rawRequest";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const RELATIVE_PATH = `/companies(${COMPANY_ID})/customers`;
const REQUEST_PATH = `${ENVIRONMENT_PATH}/api/v2.0${RELATIVE_PATH}`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = listCustomersExamplePayload.data;

const params = {
  connection,
  url: RELATIVE_PATH,
  method: "GET",
  data: undefined,
  formData: [],
  fileData: [],
  fileDataFileNames: {},
  queryParams: [{ key: "$top", value: "1" }],
  headers: [{ key: "Accept", value: "application/json" }],
  responseType: "json" as const,
  timeout: 0,
  retryDelayMS: 0,
  retryAllErrors: false,
  maxRetries: 0,
  useExponentialBackoff: false,
};

describe("rawRequest request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("sends the request under the Web API URL plus /api/v2.0 with the bearer token and returns the body as data", async () => {
    const scope = nock(HOST)
      .get(REQUEST_PATH)
      .query({ $top: "1" })
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .matchHeader("Accept", "application/json")
      .reply(200, fixture);

    const { result } = await invoke(rawRequest, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 401", async () => {
    const scope = nock(HOST)
      .get(REQUEST_PATH)
      .query(true)
      .reply(401, { error: { code: "Unauthorized", message: "The credentials are invalid" } });

    await expect(invoke(rawRequest, params)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
