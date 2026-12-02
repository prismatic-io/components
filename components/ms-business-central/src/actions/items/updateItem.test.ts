import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { createItemExamplePayload } from "../../examplePayloads";
import { updateItem } from "./updateItem";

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

describe("updateItem request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("patches every field with If-Match * when every optional input is filled", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      itemId: ITEM_ID,
      displayName: "ATHENS Desk",
      type: "Inventory",
      itemCategoryId: "e21a6a90-44e3-ea11-bb43-000d3a2feca1",
      itemCategoryCode: "TABLE",
      blocked: true,
      gtin: "1234567890123",
      pricing: {
        unitPrice: 1000.8,
        unitCost: 780.7,
        priceIncludesTax: true,
      },
      taxGroupId: "9f196a90-44e3-ea11-bb43-000d3a2feca1",
      taxGroupCode: "FURNITURE",
      baseUnitOfMeasureCode: "PCS",
      baseUnitOfMeasureId: "5ca6738a-44e3-ea11-bb43-000d3a2feca1",
    };

    const scope = nock(HOST)
      .patch(ITEM_PATH, {
        baseUnitOfMeasureCode: "PCS",
        baseUnitOfMeasureId: "5ca6738a-44e3-ea11-bb43-000d3a2feca1",
        unitCost: 780.7,
        unitPrice: 1000.8,
        priceIncludesTax: true,
        taxGroupId: "9f196a90-44e3-ea11-bb43-000d3a2feca1",
        taxGroupCode: "FURNITURE",
        itemCategoryId: "e21a6a90-44e3-ea11-bb43-000d3a2feca1",
        displayName: "ATHENS Desk",
        itemCategoryCode: "TABLE",
        blocked: true,
        gtin: "1234567890123",
        type: "Inventory",
      })
      .matchHeader("If-Match", "*")
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, fixture);

    const { result } = await invoke(updateItem, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("patches an empty body with If-Match * when every optional input is omitted", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      itemId: ITEM_ID,
      displayName: undefined,
      type: undefined,
      itemCategoryId: undefined,
      itemCategoryCode: undefined,
      blocked: undefined,
      gtin: undefined,
      pricing: {
        unitPrice: undefined,
        unitCost: undefined,
        priceIncludesTax: undefined,
      },
      taxGroupId: undefined,
      taxGroupCode: undefined,
      baseUnitOfMeasureCode: undefined,
      baseUnitOfMeasureId: undefined,
    };

    const scope = nock(HOST).patch(ITEM_PATH, {}).matchHeader("If-Match", "*").reply(200, fixture);

    const { result } = await invoke(updateItem, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("patches an empty body when the pricing group is absent", async () => {
    const params = { connection, companyId: COMPANY_ID, itemId: ITEM_ID };

    const scope = nock(HOST).patch(ITEM_PATH, {}).matchHeader("If-Match", "*").reply(200, fixture);

    const { result } = await invoke(updateItem, params as never);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 400", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      itemId: ITEM_ID,
      displayName: undefined,
      type: undefined,
      itemCategoryId: undefined,
      itemCategoryCode: undefined,
      blocked: undefined,
      gtin: undefined,
      pricing: {
        unitPrice: undefined,
        unitCost: undefined,
        priceIncludesTax: undefined,
      },
      taxGroupId: undefined,
      taxGroupCode: undefined,
      baseUnitOfMeasureCode: undefined,
      baseUnitOfMeasureId: undefined,
    };

    const scope = nock(HOST)
      .patch(ITEM_PATH)
      .reply(400, { error: { code: "BadRequest", message: "Invalid item" } });

    await expect(invoke(updateItem, params)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
