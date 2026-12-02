import { util } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { updatePurchaseOrderLineExamplePayload } from "../../examplePayloads";
import { updatePurchaseOrderLine } from "./updatePurchaseOrderLine";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const PURCHASE_ORDER_LINE_ID = updatePurchaseOrderLineExamplePayload.data.id;
const LINE_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/purchaseOrderLines(${PURCHASE_ORDER_LINE_ID})`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = updatePurchaseOrderLineExamplePayload.data;

describe("updatePurchaseOrderLine request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("patches every field with If-Match *, inputs winning over Additional Properties, when every optional input is filled", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseOrderLineId: PURCHASE_ORDER_LINE_ID,
      documentId: fixture.documentId,
      itemId: fixture.itemId,
      accountId: fixture.accountId,
      lineType: "Item",
      lineObjectNumber: "1996-S",
      description: "ATLANTA Whiteboard, base",
      quantity: 12,
      directUnitCost: 1397.3,
      additionalProperties: {
        itemVariantId: fixture.itemVariantId,
        locationId: fixture.locationId,
        quantity: 99,
      },
    };

    const scope = nock(HOST)
      .patch(LINE_PATH, {
        itemVariantId: fixture.itemVariantId,
        locationId: fixture.locationId,
        documentId: fixture.documentId,
        itemId: fixture.itemId,
        accountId: fixture.accountId,
        lineType: "Item",
        lineObjectNumber: "1996-S",
        description: "ATLANTA Whiteboard, base",
        quantity: 12,
        directUnitCost: 1397.3,
      })
      .matchHeader("If-Match", "*")
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, fixture);

    const { result } = await invoke(updatePurchaseOrderLine, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("patches an empty body with If-Match * when every optional input is omitted", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseOrderLineId: PURCHASE_ORDER_LINE_ID,
      documentId: undefined,
      itemId: undefined,
      accountId: undefined,
      lineType: undefined,
      lineObjectNumber: undefined,
      description: undefined,
      quantity: undefined,
      directUnitCost: undefined,
      additionalProperties: util.types.toObject(undefined),
    };

    const scope = nock(HOST).patch(LINE_PATH, {}).matchHeader("If-Match", "*").reply(200, fixture);

    const { result } = await invoke(updatePurchaseOrderLine, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("drops an Additional Properties key whose named input is blank (current behavior)", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseOrderLineId: PURCHASE_ORDER_LINE_ID,
      documentId: undefined,
      itemId: undefined,
      accountId: undefined,
      lineType: undefined,
      lineObjectNumber: undefined,
      description: undefined,
      quantity: undefined,
      directUnitCost: undefined,
      additionalProperties: {
        quantity: 12,
        locationId: fixture.locationId,
      },
    };

    const scope = nock(HOST)
      .patch(LINE_PATH, { locationId: fixture.locationId })
      .matchHeader("If-Match", "*")
      .reply(200, fixture);

    const { result } = await invoke(updatePurchaseOrderLine, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 412", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseOrderLineId: PURCHASE_ORDER_LINE_ID,
      documentId: undefined,
      itemId: undefined,
      accountId: undefined,
      lineType: undefined,
      lineObjectNumber: undefined,
      description: undefined,
      quantity: undefined,
      directUnitCost: undefined,
      additionalProperties: util.types.toObject(undefined),
    };

    const scope = nock(HOST)
      .patch(LINE_PATH)
      .reply(412, { error: { code: "BadRequest_PreconditionFailed", message: "Stale ETag" } });

    await expect(invoke(updatePurchaseOrderLine, params)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
