import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { updateSalesInvoiceExamplePayload } from "../../examplePayloads";
import { updateSalesInvoice } from "./updateSalesInvoice";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const SALES_INVOICE_ID = updateSalesInvoiceExamplePayload.data.id;
const INVOICE_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/salesInvoices(${SALES_INVOICE_ID})`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = updateSalesInvoiceExamplePayload.data;

const omittedParams = {
  connection,
  companyId: COMPANY_ID,
  salesInvoiceId: SALES_INVOICE_ID,
  customerId: undefined,
  customerNumber: undefined,
  billToCustomerId: undefined,
  shipToName: undefined,
  sellToAddressLine1: undefined,
  shipToAddressLine1: undefined,
  currencyCode: undefined,
  email: undefined,
  additionalProperties: {},
};

describe("updateSalesInvoice request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("patches every field with If-Match *, inputs winning over Additional Properties, when every optional input is filled", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      salesInvoiceId: SALES_INVOICE_ID,
      customerId: fixture.customerId,
      customerNumber: fixture.customerNumber,
      billToCustomerId: fixture.billToCustomerId,
      shipToName: fixture.shipToName,
      sellToAddressLine1: fixture.sellToAddressLine1,
      shipToAddressLine1: fixture.shipToAddressLine1,
      currencyCode: fixture.currencyCode,
      email: fixture.email,
      additionalProperties: {
        invoiceDate: "2024-03-02",
        salesperson: "PS",
        currencyCode: "EUR",
      },
    };

    const scope = nock(HOST)
      .patch(INVOICE_PATH, {
        invoiceDate: "2024-03-02",
        salesperson: "PS",
        currencyCode: fixture.currencyCode,
        email: fixture.email,
        sellToAddressLine1: fixture.sellToAddressLine1,
        shipToAddressLine1: fixture.shipToAddressLine1,
        shipToName: fixture.shipToName,
        customerNumber: fixture.customerNumber,
        billToCustomerId: fixture.billToCustomerId,
        customerId: fixture.customerId,
      })
      .matchHeader("If-Match", "*")
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, fixture);

    const { result } = await invoke(updateSalesInvoice, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("patches an empty body with If-Match * when every optional input is omitted", async () => {
    const scope = nock(HOST)
      .patch(INVOICE_PATH, {})
      .matchHeader("If-Match", "*")
      .reply(200, fixture);

    const { result } = await invoke(updateSalesInvoice, omittedParams);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("drops an Additional Properties key whose same-named input is blank (current behavior)", async () => {
    const scope = nock(HOST)
      .patch(INVOICE_PATH, { salesperson: "PS" })
      .matchHeader("If-Match", "*")
      .reply(200, fixture);

    const { result } = await invoke(updateSalesInvoice, {
      ...omittedParams,
      additionalProperties: { salesperson: "PS", shipToName: "Trey Research" },
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 400", async () => {
    const scope = nock(HOST)
      .patch(INVOICE_PATH)
      .reply(400, { error: { code: "BadRequest", message: "Invalid sales invoice" } });

    await expect(invoke(updateSalesInvoice, omittedParams)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
