import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { createItemExamplePayload } from "../../examplePayloads";
import { createItem } from "./createItem";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const ITEMS_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/items`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = createItemExamplePayload.data;

describe("createItem request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("posts number and displayName and returns the created item", async () => {
    const scope = nock(HOST)
      .post(ITEMS_PATH, { number: fixture.number, displayName: fixture.displayName })
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(201, fixture);

    const { result } = await invoke(createItem, {
      connection,
      companyId: COMPANY_ID,
      number: fixture.number,
      displayName: fixture.displayName,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 400", async () => {
    const scope = nock(HOST)
      .post(ITEMS_PATH)
      .reply(400, { error: { code: "BadRequest", message: "Item number already exists" } });

    await expect(
      invoke(createItem, {
        connection,
        companyId: COMPANY_ID,
        number: fixture.number,
        displayName: fixture.displayName,
      }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
