import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { createCustomerExamplePayload } from "../../examplePayloads";
import { updateCustomer } from "./updateCustomer";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const CUSTOMER_ID = createCustomerExamplePayload.data.id;
const CUSTOMER_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/customers(${CUSTOMER_ID})`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = createCustomerExamplePayload.data;

describe("updateCustomer request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("patches every field with If-Match * when every optional input is filled", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      customerId: CUSTOMER_ID,
      displayName: "Adatum Corporation",
      customerType: "Company",
      address: {
        addressLine1: "192 Market Square",
        addressLine2: "Suite 200",
        city: "Atlanta",
        state: "GA",
        postalCode: "31772",
        country: "US",
      },
      contactInfo: {
        email: "robert.townes@contoso.com",
        phoneNumber: "+1 555-555-5555",
        website: "https://www.example.com",
      },
      taxLiable: true,
      taxAreaId: "0241ba25-e60b-ef11-9f8e-6045bdc8c192",
      taxRegistrationNumber: "TAX-123",
      currencyId: "8955e220-e60b-ef11-9f8e-6045bdc8c192",
      currencyCode: "EUR",
      paymentTermsId: "7d55e220-e60b-ef11-9f8e-6045bdc8c192",
      shipmentMethodId: "0756e220-e60b-ef11-9f8e-6045bdc8c192",
      paymentMethodId: "a840ba25-e60b-ef11-9f8e-6045bdc8c192",
      blocked: "Ship",
    };

    const scope = nock(HOST)
      .patch(CUSTOMER_PATH, {
        addressLine1: "192 Market Square",
        addressLine2: "Suite 200",
        city: "Atlanta",
        state: "GA",
        country: "US",
        postalCode: "31772",
        phoneNumber: "+1 555-555-5555",
        email: "robert.townes@contoso.com",
        website: "https://www.example.com",
        taxLiable: true,
        taxAreaId: "0241ba25-e60b-ef11-9f8e-6045bdc8c192",
        displayName: "Adatum Corporation",
        currencyCode: "EUR",
        paymentTermsId: "7d55e220-e60b-ef11-9f8e-6045bdc8c192",
        currencyId: "8955e220-e60b-ef11-9f8e-6045bdc8c192",
        paymentMethodId: "a840ba25-e60b-ef11-9f8e-6045bdc8c192",
        blocked: "Ship",
        shipmentMethodId: "0756e220-e60b-ef11-9f8e-6045bdc8c192",
        type: "Company",
        taxRegistrationNumber: "TAX-123",
      })
      .matchHeader("If-Match", "*")
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, fixture);

    const { result } = await invoke(updateCustomer, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("patches an empty body with If-Match * when every optional input is omitted", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      customerId: CUSTOMER_ID,
      displayName: undefined,
      customerType: undefined,
      address: {
        addressLine1: undefined,
        addressLine2: undefined,
        city: undefined,
        state: undefined,
        postalCode: undefined,
        country: undefined,
      },
      contactInfo: {
        email: undefined,
        phoneNumber: undefined,
        website: undefined,
      },
      taxLiable: undefined,
      taxAreaId: undefined,
      taxRegistrationNumber: undefined,
      currencyId: undefined,
      currencyCode: undefined,
      paymentTermsId: undefined,
      shipmentMethodId: undefined,
      paymentMethodId: undefined,
      blocked: undefined,
    };

    const scope = nock(HOST)
      .patch(CUSTOMER_PATH, {})
      .matchHeader("If-Match", "*")
      .reply(200, fixture);

    const { result } = await invoke(updateCustomer, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("patches an empty body when the address and contactInfo groups are absent", async () => {
    const params = { connection, companyId: COMPANY_ID, customerId: CUSTOMER_ID };

    const scope = nock(HOST)
      .patch(CUSTOMER_PATH, {})
      .matchHeader("If-Match", "*")
      .reply(200, fixture);

    const { result } = await invoke(updateCustomer, params as never);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 400", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      customerId: CUSTOMER_ID,
      displayName: undefined,
      customerType: undefined,
      address: {
        addressLine1: undefined,
        addressLine2: undefined,
        city: undefined,
        state: undefined,
        postalCode: undefined,
        country: undefined,
      },
      contactInfo: {
        email: undefined,
        phoneNumber: undefined,
        website: undefined,
      },
      taxLiable: undefined,
      taxAreaId: undefined,
      taxRegistrationNumber: undefined,
      currencyId: undefined,
      currencyCode: undefined,
      paymentTermsId: undefined,
      shipmentMethodId: undefined,
      paymentMethodId: undefined,
      blocked: undefined,
    };

    const scope = nock(HOST)
      .patch(CUSTOMER_PATH)
      .reply(400, { error: { code: "BadRequest", message: "Invalid customer" } });

    await expect(invoke(updateCustomer, params)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
