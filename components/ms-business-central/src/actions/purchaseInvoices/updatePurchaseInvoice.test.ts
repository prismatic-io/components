import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { updatePurchaseInvoiceExamplePayload } from "../../examplePayloads";
import { updatePurchaseInvoice } from "./updatePurchaseInvoice";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const PURCHASE_INVOICE_ID = updatePurchaseInvoiceExamplePayload.data.id;
const INVOICE_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/purchaseInvoices(${PURCHASE_INVOICE_ID})`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = updatePurchaseInvoiceExamplePayload.data;

describe("updatePurchaseInvoice request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("patches every field with If-Match * when every optional input is filled", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseInvoiceId: PURCHASE_INVOICE_ID,
      vendorId: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
      vendorNumber: "20000",
      invoiceDates: {
        invoiceDate: "2024-01-15",
        postingDate: "2024-01-16",
        dueDate: "2024-02-15",
      },
      vendorInvoiceNumber: "INV-001",
      payToVendorId: "6e226dad-44e3-ea11-bb43-000d3a2feca1",
      payToVendorNumber: "30000",
      shipToName: "My Company",
      shipToContact: "John Doe",
      buyFromAddress: {
        buyFromAddressLine1: "100 Day Drive",
        buyFromAddressLine2: "Suite 200",
        buyFromCity: "Chicago",
        buyFromState: "IL",
        buyFromPostCode: "61236",
        buyFromCountry: "US",
      },
      currencyId: "00000000-0000-0000-0000-000000000001",
      currencyCode: "USD",
      pricesIncludeTax: true,
      discountAmount: 10,
    };

    const scope = nock(HOST)
      .patch(INVOICE_PATH, {
        vendorId: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
        vendorNumber: "20000",
        invoiceDate: "2024-01-15",
        postingDate: "2024-01-16",
        dueDate: "2024-02-15",
        vendorInvoiceNumber: "INV-001",
        payToVendorId: "6e226dad-44e3-ea11-bb43-000d3a2feca1",
        payToVendorNumber: "30000",
        shipToName: "My Company",
        shipToContact: "John Doe",
        buyFromAddressLine1: "100 Day Drive",
        buyFromAddressLine2: "Suite 200",
        buyFromCity: "Chicago",
        buyFromState: "IL",
        buyFromCountry: "US",
        buyFromPostCode: "61236",
        currencyId: "00000000-0000-0000-0000-000000000001",
        currencyCode: "USD",
        pricesIncludeTax: true,
        discountAmount: 10,
      })
      .matchHeader("If-Match", "*")
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, fixture);

    const { result } = await invoke(updatePurchaseInvoice, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("patches an empty body with If-Match * when every optional input is omitted", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseInvoiceId: PURCHASE_INVOICE_ID,
      vendorId: undefined,
      vendorNumber: undefined,
      invoiceDates: {
        invoiceDate: undefined,
        postingDate: undefined,
        dueDate: undefined,
      },
      vendorInvoiceNumber: undefined,
      payToVendorId: undefined,
      payToVendorNumber: undefined,
      shipToName: undefined,
      shipToContact: undefined,
      buyFromAddress: {
        buyFromAddressLine1: undefined,
        buyFromAddressLine2: undefined,
        buyFromCity: undefined,
        buyFromState: undefined,
        buyFromPostCode: undefined,
        buyFromCountry: undefined,
      },
      currencyId: undefined,
      currencyCode: undefined,
      pricesIncludeTax: undefined,
      discountAmount: undefined,
    };

    const scope = nock(HOST)
      .patch(INVOICE_PATH, {})
      .matchHeader("If-Match", "*")
      .reply(200, fixture);

    const { result } = await invoke(updatePurchaseInvoice, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("patches an empty body when the invoiceDates and buyFromAddress groups are absent", async () => {
    const params = { connection, companyId: COMPANY_ID, purchaseInvoiceId: PURCHASE_INVOICE_ID };

    const scope = nock(HOST)
      .patch(INVOICE_PATH, {})
      .matchHeader("If-Match", "*")
      .reply(200, fixture);

    const { result } = await invoke(updatePurchaseInvoice, params as never);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 412", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseInvoiceId: PURCHASE_INVOICE_ID,
      vendorId: undefined,
      vendorNumber: undefined,
      invoiceDates: {
        invoiceDate: undefined,
        postingDate: undefined,
        dueDate: undefined,
      },
      vendorInvoiceNumber: undefined,
      payToVendorId: undefined,
      payToVendorNumber: undefined,
      shipToName: undefined,
      shipToContact: undefined,
      buyFromAddress: {
        buyFromAddressLine1: undefined,
        buyFromAddressLine2: undefined,
        buyFromCity: undefined,
        buyFromState: undefined,
        buyFromPostCode: undefined,
        buyFromCountry: undefined,
      },
      currencyId: undefined,
      currencyCode: undefined,
      pricesIncludeTax: undefined,
      discountAmount: undefined,
    };

    const scope = nock(HOST)
      .patch(INVOICE_PATH)
      .reply(412, { error: { code: "BadRequest_PreconditionFailed", message: "Stale ETag" } });

    await expect(invoke(updatePurchaseInvoice, params)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
