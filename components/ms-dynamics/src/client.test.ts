import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { createCrmClient, getWebApiUrl } from "./client";
import { DATAVERSE_API_VERSION, ORG_BASE_URL } from "./constants";
import { createMockConnection } from "./testHelpers";

describe("getWebApiUrl", () => {
  afterEach(() => nock.cleanAll());

  test("returns the versioned Web API URL when the base URL answers", async () => {
    nock(ORG_BASE_URL).head("/").reply(200);
    await expect(getWebApiUrl(createMockConnection(), false)).resolves.toBe(
      `${ORG_BASE_URL}/api/data/v${DATAVERSE_API_VERSION}/`
    );
  });

  test("does not send the timeout as a request header", async () => {
    const scope = nock(ORG_BASE_URL, { badheaders: ["timeout"] })
      .head("/")
      .reply(200);
    await getWebApiUrl(createMockConnection(), false);
    expect(scope.isDone()).toBe(true);
  });
});

describe("createCrmClient", () => {
  afterEach(() => nock.cleanAll());

  test("fails with a clear error when the connection has no access token", async () => {
    nock(ORG_BASE_URL).head("/").reply(200);
    const connection = { ...createMockConnection(), token: {} };
    const client = await createCrmClient(connection, false);
    await expect(client.retrieveMultiple({ collection: "accounts" })).rejects.toThrow(
      "The connection has no access token"
    );
  });
});
