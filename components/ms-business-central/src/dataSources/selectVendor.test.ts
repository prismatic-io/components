import { createConnection, invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../connections";
import { getVendorExamplePayload } from "../examplePayloads";
import { selectVendor } from "./selectVendor";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/vendors`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const vendor = getVendorExamplePayload.data;

describe("selectVendor", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("requests the company's vendors and returns them keyed by id, labeled by displayName, sorted by label", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, {
        value: [
          {
            ...vendor,
            id: "4a0c3d72-44e3-ea11-bb43-000d3a2feca1",
            displayName: "Wide World Importers",
          },
          vendor,
          { ...vendor, id: "5b1d4e83-44e3-ea11-bb43-000d3a2feca1", displayName: "Fabrikam, Inc." },
        ],
      });

    const { result } = await invokeDataSource(selectVendor, { connection, companyId: COMPANY_ID });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      { key: "5b1d4e83-44e3-ea11-bb43-000d3a2feca1", label: "Fabrikam, Inc." },
      { key: "3f9b2c61-44e3-ea11-bb43-000d3a2feca1", label: "First Up Consultants" },
      { key: "4a0c3d72-44e3-ea11-bb43-000d3a2feca1", label: "Wide World Importers" },
    ]);
  });

  test("returns an empty result for an empty reply", async () => {
    const scope = nock(HOST).get(LIST_PATH).reply(200, { value: [] });

    const { result } = await invokeDataSource(selectVendor, { connection, companyId: COMPANY_ID });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([]);
  });

  test("rejects when Business Central answers 401", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .reply(401, {
        error: { code: "Unauthorized", message: "The credentials provided are incorrect" },
      });

    await expect(
      invokeDataSource(selectVendor, { connection, companyId: COMPANY_ID }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
