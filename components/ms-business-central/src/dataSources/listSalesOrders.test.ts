import { createConnection, invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../connections";
import { createSalesOrderExamplePayload, listSalesOrdersExamplePayload } from "../examplePayloads";
import { listSalesOrders } from "./listSalesOrders";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/salesOrders`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const firstOrder = listSalesOrdersExamplePayload.data.value[0];
const tenthOrder = createSalesOrderExamplePayload.data;

describe("listSalesOrders", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("requests the company's sales orders and returns them keyed by id, labeled by number, sorted by label", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, {
        value: [
          tenthOrder,
          firstOrder,
          { ...firstOrder, id: "b15fca3c-e60b-ef11-9f8e-6045bdc8c192", number: "S-ORD101005" },
        ],
      });

    const { result } = await invokeDataSource(listSalesOrders, {
      connection,
      companyId: COMPANY_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      { key: "a04eb92b-e60b-ef11-9f8e-6045bdc8c192", label: "S-ORD101001" },
      { key: "b15fca3c-e60b-ef11-9f8e-6045bdc8c192", label: "S-ORD101005" },
      { key: "54a53ee8-3835-ef11-840b-00224820d4a6", label: "S-ORD101010" },
    ]);
  });

  test("returns an empty result for an empty reply", async () => {
    const scope = nock(HOST).get(LIST_PATH).reply(200, { value: [] });

    const { result } = await invokeDataSource(listSalesOrders, {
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
      invokeDataSource(listSalesOrders, { connection, companyId: COMPANY_ID }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
