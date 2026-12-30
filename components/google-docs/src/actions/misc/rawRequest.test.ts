import { invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { getDocumentExamplePayload } from "../../examplePayloads";
import { AUTH_HEADERS, connection, DOCS_HOST } from "../../testHelpers";
import { rawRequest } from "./rawRequest";

describe("rawRequest", () => {
  afterEach(() => nock.cleanAll());

  test("forwards the method, path and bearer token and returns the response", async () => {
    const scope = nock(DOCS_HOST, { reqheaders: AUTH_HEADERS })
      .get("/v1/documents/doc-1")
      .reply(200, getDocumentExamplePayload.data);

    const { result } = await invoke(rawRequest, {
      connection,
      url: "/v1/documents/doc-1",
      method: "GET",
      data: undefined,
      formData: [],
      fileData: [],
      fileDataFileNames: {},
      queryParams: [],
      headers: [],
      responseType: "json",
      timeout: 0,
      debugRequest: false,
      retryDelayMS: 0,
      retryAllErrors: false,
      maxRetries: 0,
      useExponentialBackoff: false,
    });

    expect(result).toEqual(getDocumentExamplePayload);
    expect(scope.isDone()).toBe(true);
  });
});
