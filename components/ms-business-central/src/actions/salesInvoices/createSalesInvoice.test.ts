import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { createSalesInvoiceExamplePayload } from "../../examplePayloads";
import { createSalesInvoice } from "./createSalesInvoice";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const INVOICES_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/salesInvoices`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = createSalesInvoiceExamplePayload.data;

const omittedParams = {
  connection,
  companyId: COMPANY_ID,
  customerId: fixture.customerId,
  customerNumber: undefined,
  billToCustomerId: undefined,
  shipToName: undefined,
  sellToAddressLine1: undefined,
  shipToAddressLine1: undefined,
  currencyCode: undefined,
  email: undefined,
  additionalProperties: {},
};

describe("createSalesInvoice request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("posts every field without If-Match, inputs winning over Additional Properties, when every optional input is filled", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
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
        postingDate: "2024-03-02",
        email: "overridden@example.com",
      },
    };

    const scope = nock(HOST, { badheaders: ["If-Match"] })
      .post(INVOICES_PATH, {
        invoiceDate: "2024-03-02",
        postingDate: "2024-03-02",
        email: fixture.email,
        sellToAddressLine1: fixture.sellToAddressLine1,
        shipToAddressLine1: fixture.shipToAddressLine1,
        shipToName: fixture.shipToName,
        customerNumber: fixture.customerNumber,
        billToCustomerId: fixture.billToCustomerId,
        currencyCode: fixture.currencyCode,
        customerId: fixture.customerId,
      })
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(201, fixture);

    const { result } = await invoke(createSalesInvoice, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("posts only the customer ID when every optional input is omitted", async () => {
    const scope = nock(HOST)
      .post(INVOICES_PATH, { customerId: fixture.customerId })
      .reply(201, fixture);

    const { result } = await invoke(createSalesInvoice, omittedParams);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("drops an Additional Properties key whose same-named input is blank (current behavior)", async () => {
    const scope = nock(HOST)
      .post(INVOICES_PATH, { invoiceDate: "2024-03-02", customerId: fixture.customerId })
      .reply(201, fixture);

    const { result } = await invoke(createSalesInvoice, {
      ...omittedParams,
      additionalProperties: { invoiceDate: "2024-03-02", email: "from-additional@example.com" },
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 400", async () => {
    const scope = nock(HOST)
      .post(INVOICES_PATH)
      .reply(400, { error: { code: "BadRequest", message: "Invalid customer" } });

    await expect(invoke(createSalesInvoice, omittedParams)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
