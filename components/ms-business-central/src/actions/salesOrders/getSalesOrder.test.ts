import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { createSalesOrderExamplePayload } from "../../examplePayloads";
import { getSalesOrder } from "./getSalesOrder";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const SALES_ORDER_ID = createSalesOrderExamplePayload.data.id;
const ORDER_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/salesOrders(${SALES_ORDER_ID})`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = createSalesOrderExamplePayload.data;

const params = {
  connection,
  companyId: COMPANY_ID,
  salesOrderId: SALES_ORDER_ID,
};

describe("getSalesOrder request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("gets the sales order by ID with no query and returns it as data", async () => {
    const scope = nock(HOST)
      .get(ORDER_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, fixture);

    const { result } = await invoke(getSalesOrder, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 404", async () => {
    const scope = nock(HOST)
      .get(ORDER_PATH)
      .reply(404, { error: { code: "BadRequest_NotFound", message: "Not found" } });

    await expect(invoke(getSalesOrder, params)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
