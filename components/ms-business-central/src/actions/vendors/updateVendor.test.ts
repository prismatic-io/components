import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { updateVendorExamplePayload } from "../../examplePayloads";
import { updateVendor } from "./updateVendor";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const VENDOR_ID = updateVendorExamplePayload.data.id;
const VENDOR_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/vendors(${VENDOR_ID})`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = updateVendorExamplePayload.data;

const omittedParams = {
  connection,
  companyId: COMPANY_ID,
  vendorId: VENDOR_ID,
  displayName: undefined,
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
  taxLiable: undefined,
  taxRegistrationNumber: undefined,
  currencyId: undefined,
  currencyCode: undefined,
  irs1099Code: undefined,
  paymentTermsId: undefined,
  paymentMethodId: undefined,
  blocked: undefined,
};

describe("updateVendor request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("patches every field with If-Match * when every optional input is filled", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      vendorId: VENDOR_ID,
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
      blocked: "All",
    };

    const scope = nock(HOST)
      .patch(VENDOR_PATH, {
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
        displayName: "First Up Consultants",
        currencyCode: "USD",
        currencyId: "5d115c9c-44e3-ea11-bb43-000d3a2feca1",
        paymentTermsId: "04a5738a-44e3-ea11-bb43-000d3a2feca1",
        paymentMethodId: "3b196a90-44e3-ea11-bb43-000d3a2feca1",
        blocked: "All",
        irs1099Code: "MISC-01",
      })
      .matchHeader("If-Match", "*")
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, fixture);

    const { result } = await invoke(updateVendor, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("patches an empty body with If-Match * when every optional input is omitted", async () => {
    const scope = nock(HOST)
      .patch(VENDOR_PATH, {})
      .matchHeader("If-Match", "*")
      .reply(200, fixture);

    const { result } = await invoke(updateVendor, omittedParams);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("patches an empty body when the address and contactInfo groups are absent", async () => {
    const params = { connection, companyId: COMPANY_ID, vendorId: VENDOR_ID };

    const scope = nock(HOST)
      .patch(VENDOR_PATH, {})
      .matchHeader("If-Match", "*")
      .reply(200, fixture);

    const { result } = await invoke(updateVendor, params as never);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 400", async () => {
    const scope = nock(HOST)
      .patch(VENDOR_PATH)
      .reply(400, { error: { code: "BadRequest", message: "Invalid vendor" } });

    await expect(invoke(updateVendor, omittedParams)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
