import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { getSalesInvoiceExamplePayload } from "../../examplePayloads";
import { getSalesInvoice } from "./getSalesInvoice";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const SALES_INVOICE_ID = getSalesInvoiceExamplePayload.data.id;
const INVOICE_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/salesInvoices(${SALES_INVOICE_ID})`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = getSalesInvoiceExamplePayload.data;

const params = {
  connection,
  companyId: COMPANY_ID,
  salesInvoiceId: SALES_INVOICE_ID,
};

describe("getSalesInvoice request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("gets the sales invoice by ID with no query and returns it as data", async () => {
    const scope = nock(HOST)
      .get(INVOICE_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, fixture);

    const { result } = await invoke(getSalesInvoice, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 404", async () => {
    const scope = nock(HOST)
      .get(INVOICE_PATH)
      .reply(404, { error: { code: "BadRequest_NotFound", message: "Not found" } });

    await expect(invoke(getSalesInvoice, params)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
