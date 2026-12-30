import { invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { rawRequestExamplePayload } from "../../examplePayloads";
import { GMAIL_HOST, OAUTH_ACCESS_TOKEN, oauthConnection } from "../../testHelpers";
import { rawRequest } from "./rawRequest";

describe("rawRequest", () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterEach(() => {
    nock.cleanAll();
  });

  it("forwards the GET with the Bearer token and returns the response untouched", async () => {
    const scope = nock(GMAIL_HOST)
      .get("/gmail/v1/users/me/messages")
      .query({ maxResults: "2" })
      .matchHeader("authorization", `Bearer ${OAUTH_ACCESS_TOKEN}`)
      .matchHeader("x-custom", "yes")
      .reply(200, rawRequestExamplePayload.data);

    const { result } = await invoke(rawRequest, {
      connection: oauthConnection,
      url: "/v1/users/me/messages",
      method: "GET",
      data: undefined,
      formData: [],
      fileData: [],
      fileDataFileNames: undefined,
      queryParams: [{ key: "maxResults", value: "2" }],
      headers: [{ key: "x-custom", value: "yes" }],
      responseType: "json",
      timeout: 0,
      retryDelayMS: 0,
      retryAllErrors: false,
      maxRetries: 0,
      useExponentialBackoff: false,
    });

    expect(result.data).toEqual(rawRequestExamplePayload.data);
    expect(scope.isDone()).toBe(true);
  });
});
