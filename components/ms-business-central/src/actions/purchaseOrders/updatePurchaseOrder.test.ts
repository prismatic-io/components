import { util } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { updatePurchaseOrderExamplePayload } from "../../examplePayloads";
import { updatePurchaseOrder } from "./updatePurchaseOrder";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const PURCHASE_ORDER_ID = updatePurchaseOrderExamplePayload.data.id;
const ORDER_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/purchaseOrders(${PURCHASE_ORDER_ID})`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = updatePurchaseOrderExamplePayload.data;

describe("updatePurchaseOrder request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("patches every field with If-Match *, inputs winning over Additional Properties, when every optional input is filled", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseOrderId: PURCHASE_ORDER_ID,
      vendorNumber: "20000",
      shipToAddressLine1: "100 Day Drive",
      shipToName: "First Up Consultants",
      currencyCode: "USD",
      orderDate: "2021-01-01",
      payToVendorId: fixture.payToVendorId,
      payToVendorNumber: "20000",
      purchaser: "First Up Consultants",
      discountAmount: 0.1,
      additionalProperties: {
        buyFromCity: "Chicago",
        buyFromPostCode: "61236",
        orderDate: "2030-12-31",
      },
    };

    const scope = nock(HOST)
      .patch(ORDER_PATH, {
        buyFromCity: "Chicago",
        buyFromPostCode: "61236",
        shipToName: "First Up Consultants",
        shipToAddressLine1: "100 Day Drive",
        currencyCode: "USD",
        orderDate: "2021-01-01",
        vendorNumber: "20000",
        payToVendorId: fixture.payToVendorId,
        payToVendorNumber: "20000",
        purchaser: "First Up Consultants",
        discountAmount: 0.1,
      })
      .matchHeader("If-Match", "*")
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, fixture);

    const { result } = await invoke(updatePurchaseOrder, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("patches an empty body with If-Match * when every optional input is omitted", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseOrderId: PURCHASE_ORDER_ID,
      vendorNumber: undefined,
      shipToAddressLine1: undefined,
      shipToName: undefined,
      currencyCode: undefined,
      orderDate: undefined,
      payToVendorId: undefined,
      payToVendorNumber: undefined,
      purchaser: undefined,
      discountAmount: undefined,
      additionalProperties: util.types.toObject(undefined),
    };

    const scope = nock(HOST).patch(ORDER_PATH, {}).matchHeader("If-Match", "*").reply(200, fixture);

    const { result } = await invoke(updatePurchaseOrder, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("drops an Additional Properties key whose named input is blank (current behavior)", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseOrderId: PURCHASE_ORDER_ID,
      vendorNumber: undefined,
      shipToAddressLine1: undefined,
      shipToName: undefined,
      currencyCode: undefined,
      orderDate: undefined,
      payToVendorId: undefined,
      payToVendorNumber: undefined,
      purchaser: undefined,
      discountAmount: undefined,
      additionalProperties: {
        purchaser: "First Up Consultants",
        buyFromCity: "Chicago",
      },
    };

    const scope = nock(HOST)
      .patch(ORDER_PATH, { buyFromCity: "Chicago" })
      .matchHeader("If-Match", "*")
      .reply(200, fixture);

    const { result } = await invoke(updatePurchaseOrder, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 412", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseOrderId: PURCHASE_ORDER_ID,
      vendorNumber: undefined,
      shipToAddressLine1: undefined,
      shipToName: undefined,
      currencyCode: undefined,
      orderDate: undefined,
      payToVendorId: undefined,
      payToVendorNumber: undefined,
      purchaser: undefined,
      discountAmount: undefined,
      additionalProperties: util.types.toObject(undefined),
    };

    const scope = nock(HOST)
      .patch(ORDER_PATH)
      .reply(412, { error: { code: "BadRequest_PreconditionFailed", message: "Stale ETag" } });

    await expect(invoke(updatePurchaseOrder, params)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
