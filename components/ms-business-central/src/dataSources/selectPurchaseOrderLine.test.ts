import { util } from "@prismatic-io/spectral";
import { createConnection, invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../connections";
import {
  getPurchaseOrderExamplePayload,
  getPurchaseOrderLineExamplePayload,
} from "../examplePayloads";
import { selectPurchaseOrderLine } from "./selectPurchaseOrderLine";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const PURCHASE_ORDER_ID = getPurchaseOrderExamplePayload.data.id;
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/purchaseOrders(${PURCHASE_ORDER_ID})/purchaseOrderLines`;
const LINES_PATH_PREFIX = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/purchaseOrders`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const line = getPurchaseOrderLineExamplePayload.data;

describe("selectPurchaseOrderLine", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("requests the purchase order's lines and returns them keyed by id, labeled `sequence - description`, sorted by label", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, {
        value: [
          {
            ...line,
            id: "2f9dcad1-44e3-ea11-bb43-000d3a2feca1",
            sequence: 20000,
            description: "ANTWERP Conference Table",
          },
          {
            ...line,
            id: "30aedbe2-44e3-ea11-bb43-000d3a2feca1",
            sequence: 9000,
            description: "ATHENS Desk",
          },
          line,
        ],
      });

    const { result } = await invokeDataSource(selectPurchaseOrderLine, {
      connection,
      companyId: COMPANY_ID,
      purchaseOrderId: PURCHASE_ORDER_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      { key: "1e8cb9c0-44e3-ea11-bb43-000d3a2feca1", label: "10000 - ATLANTA Whiteboard, base" },
      { key: "2f9dcad1-44e3-ea11-bb43-000d3a2feca1", label: "20000 - ANTWERP Conference Table" },
      { key: "30aedbe2-44e3-ea11-bb43-000d3a2feca1", label: "9000 - ATHENS Desk" },
    ]);
  });

  test("returns an empty result for an empty reply", async () => {
    const scope = nock(HOST).get(LIST_PATH).reply(200, { value: [] });

    const { result } = await invokeDataSource(selectPurchaseOrderLine, {
      connection,
      companyId: COMPANY_ID,
      purchaseOrderId: PURCHASE_ORDER_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([]);
  });

  test("rejects when Business Central answers 401", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .reply(401, {
        error: { code: "Unauthorized", message: "The credentials provided are incorrect" },
      });

    await expect(
      invokeDataSource(selectPurchaseOrderLine, {
        connection,
        companyId: COMPANY_ID,
        purchaseOrderId: PURCHASE_ORDER_ID,
      }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });

  test("requests purchaseOrders()/purchaseOrderLines when the cleaned purchaseOrderId is empty (current behavior)", async () => {
    const cleanedPurchaseOrderId = util.types.toString(undefined);
    const scope = nock(HOST)
      .get(`${LINES_PATH_PREFIX}()/purchaseOrderLines`)
      .reply(200, { value: [] });

    const { result } = await invokeDataSource(selectPurchaseOrderLine, {
      connection,
      companyId: COMPANY_ID,
      purchaseOrderId: cleanedPurchaseOrderId,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([]);
  });

  test("requests purchaseOrders(undefined)/purchaseOrderLines when purchaseOrderId is not supplied (current behavior)", async () => {
    const scope = nock(HOST)
      .get(`${LINES_PATH_PREFIX}(undefined)/purchaseOrderLines`)
      .reply(200, { value: [] });

    const { result } = await invokeDataSource(selectPurchaseOrderLine, {
      connection,
      companyId: COMPANY_ID,
      // @ts-expect-error purchaseOrderId is typed string; this pins the unguarded interpolation.
      purchaseOrderId: undefined,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([]);
  });
});
