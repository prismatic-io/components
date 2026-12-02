import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { createItemExamplePayload } from "../../examplePayloads";
import { getItem } from "./getItem";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const ITEM_ID = createItemExamplePayload.data.id;
const ITEM_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/items(${ITEM_ID})`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = createItemExamplePayload.data;

describe("getItem request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("gets the item by ID and returns the response body as data", async () => {
    const scope = nock(HOST)
      .get(ITEM_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, fixture);

    const { result } = await invoke(getItem, {
      connection,
      companyId: COMPANY_ID,
      itemId: ITEM_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 404", async () => {
    const scope = nock(HOST)
      .get(ITEM_PATH)
      .reply(404, { error: { code: "BadRequest_NotFound", message: "Item not found" } });

    await expect(
      invoke(getItem, { connection, companyId: COMPANY_ID, itemId: ITEM_ID }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
