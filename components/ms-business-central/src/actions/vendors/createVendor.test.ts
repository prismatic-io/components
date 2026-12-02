import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { createVendorExamplePayload } from "../../examplePayloads";
import { createVendorInputs } from "../../inputs";
import { createVendor } from "./createVendor";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const VENDORS_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/vendors`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = createVendorExamplePayload.data;

const omittedParams = {
  connection,
  companyId: COMPANY_ID,
  displayName: "First Up Consultants",
  address: {
    addressLine1: undefined,
    addressLine2: undefined,
    city: undefined,
    state: undefined,
    country: undefined,
    postalCode: undefined,
  },
  contactInfo: {
    email: undefined,
    phoneNumber: undefined,
    website: undefined,
  },
  taxLiable: createVendorInputs.taxLiable.clean(undefined),
  taxRegistrationNumber: undefined,
  currencyId: undefined,
  currencyCode: undefined,
  irs1099Code: undefined,
  paymentTermsId: undefined,
  paymentMethodId: undefined,
  blocked: undefined,
};

describe("createVendor request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("posts every field when every optional input is filled", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      displayName: "First Up Consultants",
      address: {
        addressLine1: "100 Day Drive",
        addressLine2: "Suite 200",
        city: "Chicago",
        state: "IL",
        country: "US",
        postalCode: "61236",
      },
      contactInfo: {
        email: "vendor@contoso.com",
        phoneNumber: "+1 555-555-5555",
        website: "https://www.example.com",
      },
      taxLiable: true,
      taxRegistrationNumber: "TAX-123",
      currencyId: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
      currencyCode: "USD",
      irs1099Code: "MISC-01",
      paymentTermsId: "04a5738a-44e3-ea11-bb43-000d3a2feca1",
      paymentMethodId: "3b196a90-44e3-ea11-bb43-000d3a2feca1",
      blocked: "Payment",
    };

    const scope = nock(HOST)
      .post(VENDORS_PATH, {
        addressLine1: "100 Day Drive",
        addressLine2: "Suite 200",
        city: "Chicago",
        state: "IL",
        country: "US",
        postalCode: "61236",
        phoneNumber: "+1 555-555-5555",
        email: "vendor@contoso.com",
        website: "https://www.example.com",
        taxLiable: true,
        taxRegistrationNumber: "TAX-123",
        blocked: "Payment",
        currencyId: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
        currencyCode: "USD",
        irs1099Code: "MISC-01",
        paymentTermsId: "04a5738a-44e3-ea11-bb43-000d3a2feca1",
        paymentMethodId: "3b196a90-44e3-ea11-bb43-000d3a2feca1",
        displayName: "First Up Consultants",
      })
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(201, fixture);

    const { result } = await invoke(createVendor, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("posts displayName and taxLiable false when every optional input is omitted (current behavior)", async () => {
    const scope = nock(HOST)
      .post(VENDORS_PATH, { displayName: "First Up Consultants", taxLiable: false })
      .reply(201, fixture);

    const { result } = await invoke(createVendor, omittedParams);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("posts the flat fields when the address and contactInfo groups are absent", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      displayName: "First Up Consultants",
      taxLiable: false,
    };

    const scope = nock(HOST)
      .post(VENDORS_PATH, { displayName: "First Up Consultants", taxLiable: false })
      .reply(201, fixture);

    const { result } = await invoke(createVendor, params as never);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 400", async () => {
    const scope = nock(HOST)
      .post(VENDORS_PATH)
      .reply(400, { error: { code: "BadRequest", message: "Invalid vendor" } });

    await expect(invoke(createVendor, omittedParams)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
