import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { createCustomerExamplePayload } from "../../examplePayloads";
import { createCustomer } from "./createCustomer";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const CUSTOMERS_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/customers`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = createCustomerExamplePayload.data;

const requiredParams = {
  connection,
  companyId: COMPANY_ID,
  displayName: "Adatum Corporation",
  type: "Company",
  addressLine1: "192 Market Square",
  city: "Atlanta",
  state: "GA",
  country: "US",
  postalCode: "31772",
  email: "robert.townes@contoso.com",
  taxLiable: true,
  taxAreaId: "0241ba25-e60b-ef11-9f8e-6045bdc8c192",
  currencyId: "8955e220-e60b-ef11-9f8e-6045bdc8c192",
  currencyCode: "EUR",
  paymentTermsId: "7d55e220-e60b-ef11-9f8e-6045bdc8c192",
  shipmentMethodId: "0756e220-e60b-ef11-9f8e-6045bdc8c192",
  paymentMethodId: "a840ba25-e60b-ef11-9f8e-6045bdc8c192",
};

const requiredBody = {
  addressLine1: "192 Market Square",
  city: "Atlanta",
  state: "GA",
  country: "US",
  postalCode: "31772",
  email: "robert.townes@contoso.com",
  taxLiable: true,
  taxAreaId: "0241ba25-e60b-ef11-9f8e-6045bdc8c192",
  type: "Company",
  shipmentMethodId: "0756e220-e60b-ef11-9f8e-6045bdc8c192",
  paymentMethodId: "a840ba25-e60b-ef11-9f8e-6045bdc8c192",
  currencyCode: "EUR",
  paymentTermsId: "7d55e220-e60b-ef11-9f8e-6045bdc8c192",
  currencyId: "8955e220-e60b-ef11-9f8e-6045bdc8c192",
  displayName: "Adatum Corporation",
};

const omittedOptionals = {
  addressLine2: undefined,
  phoneNumber: undefined,
  website: undefined,
  taxRegistrationNumber: undefined,
  blocked: undefined,
};

describe("createCustomer request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("posts every field when every optional input is filled", async () => {
    const params = {
      ...requiredParams,
      addressLine2: "Suite 200",
      phoneNumber: "+1 555-555-5555",
      website: "https://www.example.com",
      taxRegistrationNumber: "TAX-123",
      blocked: "Ship",
    };

    const scope = nock(HOST)
      .post(CUSTOMERS_PATH, {
        ...requiredBody,
        addressLine2: "Suite 200",
        phoneNumber: "+1 555-555-5555",
        website: "https://www.example.com",
        taxRegistrationNumber: "TAX-123",
        blocked: "Ship",
      })
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(201, fixture);

    const { result } = await invoke(createCustomer, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("posts only the required fields when every optional input is omitted", async () => {
    const scope = nock(HOST).post(CUSTOMERS_PATH, requiredBody).reply(201, fixture);

    const { result } = await invoke(createCustomer, { ...requiredParams, ...omittedOptionals });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 400", async () => {
    const scope = nock(HOST)
      .post(CUSTOMERS_PATH)
      .reply(400, { error: { code: "BadRequest", message: "Invalid customer" } });

    await expect(
      invoke(createCustomer, { ...requiredParams, ...omittedOptionals }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
