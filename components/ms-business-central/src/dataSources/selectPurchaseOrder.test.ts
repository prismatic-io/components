import { createConnection, invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../connections";
import { getPurchaseOrderExamplePayload } from "../examplePayloads";
import { selectPurchaseOrder } from "./selectPurchaseOrder";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/purchaseOrders`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const purchaseOrder = getPurchaseOrderExamplePayload.data;

describe("selectPurchaseOrder", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("requests the company's purchase orders and returns them keyed by id, labeled `number - vendorName`, sorted by label", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, {
        value: [
          {
            ...purchaseOrder,
            id: "a71f6dad-44e3-ea11-bb43-000d3a2feca1",
            number: "108003",
            vendorName: "Fabrikam, Inc.",
          },
          purchaseOrder,
          {
            ...purchaseOrder,
            id: "b82f7ebe-44e3-ea11-bb43-000d3a2feca1",
            number: "108002",
            vendorName: "Wide World Importers",
          },
        ],
      });

    const { result } = await invokeDataSource(selectPurchaseOrder, {
      connection,
      companyId: COMPANY_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      { key: "960f5c9c-44e3-ea11-bb43-000d3a2feca1", label: "108001 - First Up Consultants" },
      { key: "b82f7ebe-44e3-ea11-bb43-000d3a2feca1", label: "108002 - Wide World Importers" },
      { key: "a71f6dad-44e3-ea11-bb43-000d3a2feca1", label: "108003 - Fabrikam, Inc." },
    ]);
  });

  test("returns an empty result for an empty reply", async () => {
    const scope = nock(HOST).get(LIST_PATH).reply(200, { value: [] });

    const { result } = await invokeDataSource(selectPurchaseOrder, {
      connection,
      companyId: COMPANY_ID,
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
      invokeDataSource(selectPurchaseOrder, { connection, companyId: COMPANY_ID }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
