import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { updateCompanyInformationExamplePayload } from "../../examplePayloads";
import { updateCompanyInformation } from "./updateCompanyInformation";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const COMPANY_INFORMATION_ID = updateCompanyInformationExamplePayload.data.id;
const COMPANY_INFORMATION_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/companyInformation(${COMPANY_INFORMATION_ID})`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = updateCompanyInformationExamplePayload.data;

const omittedParams = {
  connection,
  companyId: COMPANY_ID,
  companyInformationId: COMPANY_INFORMATION_ID,
  companyDisplayName: undefined,
  address: {
    companyAddressLine1: undefined,
    companyAddressLine2: undefined,
    companyCity: undefined,
    companyState: undefined,
    companyCountry: undefined,
    companyPostalCode: undefined,
  },
  contactInfo: {
    companyEmail: undefined,
    companyPhoneNumber: undefined,
    companyFaxNumber: undefined,
    companyWebsite: undefined,
  },
  companyTaxRegistrationNumber: undefined,
  companyCurrencyCode: undefined,
  companyCurrentFiscalYearStartDate: undefined,
  companyIndustry: undefined,
};

describe("updateCompanyInformation request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("patches every field with If-Match * when every optional input is filled", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      companyInformationId: COMPANY_INFORMATION_ID,
      companyDisplayName: "CRONUS USA, Inc.",
      address: {
        companyAddressLine1: "7122 South Ashford Street",
        companyAddressLine2: "Westminster",
        companyCity: "Atlanta",
        companyState: "GA",
        companyCountry: "US",
        companyPostalCode: "31772",
      },
      contactInfo: {
        companyEmail: "info@example.com",
        companyPhoneNumber: "+1 425 555 0100",
        companyFaxNumber: "+1 425 555 0101",
        companyWebsite: "www.example.com",
      },
      companyTaxRegistrationNumber: "48-1234567",
      companyCurrencyCode: "USD",
      companyCurrentFiscalYearStartDate: "2021-01-01",
      companyIndustry: "Manufacturing",
    };

    const scope = nock(HOST)
      .patch(COMPANY_INFORMATION_PATH, {
        phoneNumber: "+1 425 555 0100",
        faxNumber: "+1 425 555 0101",
        industry: "Manufacturing",
        city: "Atlanta",
        country: "US",
        postalCode: "31772",
        state: "GA",
        taxRegistrationNumber: "48-1234567",
        website: "www.example.com",
        email: "info@example.com",
        currencyCode: "USD",
        currentFiscalYearStartDate: "2021-01-01",
        displayName: "CRONUS USA, Inc.",
        addressLine1: "7122 South Ashford Street",
        addressLine2: "Westminster",
      })
      .matchHeader("If-Match", "*")
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, fixture);

    const { result } = await invoke(updateCompanyInformation, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("patches an empty body with If-Match * when every optional input is omitted", async () => {
    const scope = nock(HOST)
      .patch(COMPANY_INFORMATION_PATH, {})
      .matchHeader("If-Match", "*")
      .reply(200, fixture);

    const { result } = await invoke(updateCompanyInformation, omittedParams);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("patches an empty body when the address and contactInfo groups are absent", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      companyInformationId: COMPANY_INFORMATION_ID,
    };

    const scope = nock(HOST)
      .patch(COMPANY_INFORMATION_PATH, {})
      .matchHeader("If-Match", "*")
      .reply(200, fixture);

    const { result } = await invoke(updateCompanyInformation, params as never);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 400", async () => {
    const scope = nock(HOST)
      .patch(COMPANY_INFORMATION_PATH)
      .reply(400, { error: { code: "BadRequest", message: "Invalid company information" } });

    await expect(invoke(updateCompanyInformation, omittedParams)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
