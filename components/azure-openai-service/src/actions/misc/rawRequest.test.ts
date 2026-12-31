import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { beforeEach, describe, expect, test } from "vitest";
import { apiKey } from "../../connections";
import actions from "./rawRequest";

const conn = createConnection(apiKey, {
  apiKey: "test-key",
  organization: "",
  isOpenAIKey: "true",
  apiVersion: "",
});

describe("rawRequest", () => {
  beforeEach(() => {
    nock.cleanAll();
  });

  test("happy path forwards request and returns response", async () => {
    const mockResponse = {
      object: "list",
      data: [
        {
          id: "gpt-4o-mini",
          object: "model",
          created: 1721172741,
          owned_by: "system",
        },
      ],
    };

    nock("https://api.openai.com").get("/v1/models").reply(200, mockResponse);

    const { result } = await invoke(actions.rawRequest, {
      connection: conn,
      url: "/v1/models",
      method: "GET",
      data: "",
      formData: [],
      fileData: [],
      fileDataFileNames: {},
      headers: [],
      queryParams: [],
      responseType: "json",
      timeout: 0,
      retryDelayMS: 0,
      retryAllErrors: false,
      maxRetries: 0,
      useExponentialBackoff: false,
    });

    expect(result.data).toEqual(mockResponse);
  });
});
