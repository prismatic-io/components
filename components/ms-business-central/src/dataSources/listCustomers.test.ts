import { createConnection, invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../connections";
import { getCustomerExamplePayload, listCustomersExamplePayload } from "../examplePayloads";
import { listCustomers } from "./listCustomers";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/customers`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const adatum = listCustomersExamplePayload.data.value[0];
const treyResearch = listCustomersExamplePayload.data.value[1];
const cohoWinery = getCustomerExamplePayload.data;

describe("listCustomers", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("requests the company's customers and returns them keyed by id, labeled by displayName, sorted by label", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, {
        value: [treyResearch, cohoWinery, adatum],
      });

    const { result } = await invokeDataSource(listCustomers, { connection, companyId: COMPANY_ID });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      { key: "7e57e220-e60b-ef11-9f8e-6045bdc8c192", label: "Adatum Corporation" },
      { key: "8ba01a7a-5734-ef11-8409-7c1e5213ec0e", label: "Coho Winery" },
      { key: "7f57e220-e60b-ef11-9f8e-6045bdc8c192", label: "Trey Research" },
    ]);
  });

  test("returns an empty result for an empty reply", async () => {
    const scope = nock(HOST).get(LIST_PATH).reply(200, { value: [] });

    const { result } = await invokeDataSource(listCustomers, { connection, companyId: COMPANY_ID });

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
      invokeDataSource(listCustomers, { connection, companyId: COMPANY_ID }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
