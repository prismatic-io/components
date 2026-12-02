import { createConnection, invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../connections";
import { getSalesShipmentLinesExamplePayload } from "../examplePayloads";
import { selectSalesShipmentLine } from "./selectSalesShipmentLine";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/salesShipmentLines`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const line = getSalesShipmentLinesExamplePayload.data;

describe("selectSalesShipmentLine", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("requests the company's sales shipment lines and returns them keyed by id, labeled `documentNo - description`, sorted by label", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, {
        value: [
          {
            ...line,
            id: "508b4567-e60b-ef11-9f8e-6045bdc8c192",
            documentNo: "S-SHPT102002",
            description: "PARIS Guest Chair, black",
          },
          line,
          { ...line, id: "619c5678-e60b-ef11-9f8e-6045bdc8c192", description: "ATHENS Desk" },
        ],
      });

    const { result } = await invokeDataSource(selectSalesShipmentLine, {
      connection,
      companyId: COMPANY_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      { key: "4f7a3456-e60b-ef11-9f8e-6045bdc8c192", label: "S-SHPT102001 - AMSTERDAM Lamp" },
      { key: "619c5678-e60b-ef11-9f8e-6045bdc8c192", label: "S-SHPT102001 - ATHENS Desk" },
      {
        key: "508b4567-e60b-ef11-9f8e-6045bdc8c192",
        label: "S-SHPT102002 - PARIS Guest Chair, black",
      },
    ]);
  });

  test("returns an empty result for an empty reply", async () => {
    const scope = nock(HOST).get(LIST_PATH).reply(200, { value: [] });

    const { result } = await invokeDataSource(selectSalesShipmentLine, {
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
      invokeDataSource(selectSalesShipmentLine, { connection, companyId: COMPANY_ID }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
