import { createConnection, invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../connections";
import { getSaleShipmentExamplePayload, listSaleShipmentsExamplePayload } from "../examplePayloads";
import { listSalesShipment } from "./listSalesShipment";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/salesShipments`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const firstShipment = listSaleShipmentsExamplePayload.data.value[0];
const secondShipment = getSaleShipmentExamplePayload.data;

describe("listSalesShipment", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("requests the company's sales shipments and returns them keyed by id, labeled by number, sorted by label", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, {
        value: [
          { ...firstShipment, id: "758b4567-e60b-ef11-9f8e-6045bdc8c192", number: "S-SHPT102003" },
          firstShipment,
          secondShipment,
        ],
      });

    const { result } = await invokeDataSource(listSalesShipment, {
      connection,
      companyId: COMPANY_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      { key: "437a3456-e60b-ef11-9f8e-6045bdc8c192", label: "S-SHPT102001" },
      { key: "647a3456-e60b-ef11-9f8e-6045bdc8c192", label: "S-SHPT102002" },
      { key: "758b4567-e60b-ef11-9f8e-6045bdc8c192", label: "S-SHPT102003" },
    ]);
  });

  test("returns an empty result for an empty reply", async () => {
    const scope = nock(HOST).get(LIST_PATH).reply(200, { value: [] });

    const { result } = await invokeDataSource(listSalesShipment, {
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
      invokeDataSource(listSalesShipment, { connection, companyId: COMPANY_ID }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
