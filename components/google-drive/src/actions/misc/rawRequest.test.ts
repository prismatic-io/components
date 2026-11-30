import nock from "nock";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { connection as connectionDefinition } from "../../connections";
import rawRequest from "./rawRequest";

const connection = createConnection(connectionDefinition, {}, { access_token: "test-token" });
const DRIVE = "https://www.googleapis.com";

describe("rawRequest", () => {
  afterEach(() => nock.cleanAll());

  test("sends a raw request and forwards the auth token", async () => {
    nock(DRIVE, { reqheaders: { Authorization: "Bearer test-token" } })
      .get("/drive/v3/files")
      .reply(200, { kind: "drive#fileList" });

    const { result } = await invoke(rawRequest, {
      connection,
      url: "/files",
      method: "GET",
      data: undefined,
      formData: undefined,
      fileData: undefined,
      fileDataFileNames: undefined,
      queryParams: undefined,
      headers: undefined,
      responseType: "json",
      timeout: undefined,
      retryDelayMS: undefined,
      retryAllErrors: undefined,
      maxRetries: undefined,
      useExponentialBackoff: undefined,
    });

    expect(result.data).toEqual({ kind: "drive#fileList" });
  });

  test("rejects a connection with no access token before sending anything", async () => {
    const scope = nock(DRIVE).get("/drive/v3/files").reply(200, {});

    await expect(
      invoke(rawRequest, {
        connection: createConnection(connectionDefinition, {}, {}),
        url: "/files",
        method: "GET",
        data: undefined,
        formData: undefined,
        fileData: undefined,
        fileDataFileNames: undefined,
        queryParams: undefined,
        headers: undefined,
        responseType: "json",
        timeout: undefined,
        retryDelayMS: undefined,
        retryAllErrors: undefined,
        maxRetries: undefined,
        useExponentialBackoff: undefined,
      }),
    ).rejects.toThrow("Did not receive a valid token.");
    expect(scope.isDone()).toBe(false);
  });

  test("rejects a connection with no token object at all before sending anything", async () => {
    const scope = nock(DRIVE).get("/drive/v3/files").reply(200, {});
    const untokened = { ...connection, token: undefined };

    await expect(
      invoke(rawRequest, {
        connection: untokened,
        url: "/files",
        method: "GET",
        data: undefined,
        formData: undefined,
        fileData: undefined,
        fileDataFileNames: undefined,
        queryParams: undefined,
        headers: undefined,
        responseType: "json",
        timeout: undefined,
        retryDelayMS: undefined,
        retryAllErrors: undefined,
        maxRetries: undefined,
        useExponentialBackoff: undefined,
      }),
    ).rejects.toThrow("Did not receive a valid token.");
    expect(scope.isDone()).toBe(false);
  });
});
