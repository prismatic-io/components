import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { getVendorExamplePayload } from "../../examplePayloads";
import { getVendor } from "./getVendor";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const VENDOR_ID = getVendorExamplePayload.data.id;
const VENDOR_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/vendors(${VENDOR_ID})`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = getVendorExamplePayload.data;

describe("getVendor request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("gets the vendor by ID and returns the response body as data", async () => {
    const scope = nock(HOST)
      .get(VENDOR_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, fixture);

    const { result } = await invoke(getVendor, {
      connection,
      companyId: COMPANY_ID,
      vendorId: VENDOR_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 404", async () => {
    const scope = nock(HOST)
      .get(VENDOR_PATH)
      .reply(404, { error: { code: "BadRequest_NotFound", message: "Vendor not found" } });

    await expect(
      invoke(getVendor, { connection, companyId: COMPANY_ID, vendorId: VENDOR_ID }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
