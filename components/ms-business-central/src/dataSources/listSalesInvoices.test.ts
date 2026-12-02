import { createConnection, invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../connections";
import { getSalesInvoiceExamplePayload } from "../examplePayloads";
import { listSalesInvoices } from "./listSalesInvoices";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/salesInvoices`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const salesInvoice = getSalesInvoiceExamplePayload.data;

describe("listSalesInvoices", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("requests the company's sales invoices and returns them keyed by id, labeled by number, sorted by label", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, {
        value: [
          { ...salesInvoice, id: "b94fba3c-e60b-ef11-9f8e-6045bdc8c192", number: "PS-INV103003" },
          salesInvoice,
          { ...salesInvoice, id: "c050cb4d-e60b-ef11-9f8e-6045bdc8c192", number: "PS-INV103002" },
        ],
      });

    const { result } = await invokeDataSource(listSalesInvoices, {
      connection,
      companyId: COMPANY_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      { key: "a84eb92b-e60b-ef11-9f8e-6045bdc8c192", label: "PS-INV103001" },
      { key: "c050cb4d-e60b-ef11-9f8e-6045bdc8c192", label: "PS-INV103002" },
      { key: "b94fba3c-e60b-ef11-9f8e-6045bdc8c192", label: "PS-INV103003" },
    ]);
  });

  test("returns an empty result for an empty reply", async () => {
    const scope = nock(HOST).get(LIST_PATH).reply(200, { value: [] });

    const { result } = await invokeDataSource(listSalesInvoices, {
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
      invokeDataSource(listSalesInvoices, { connection, companyId: COMPANY_ID }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
