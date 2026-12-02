import { createConnection, invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../connections";
import { listCompaniesExamplePayload } from "../examplePayloads";
import { listCompanies } from "./listCompanies";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const company = listCompaniesExamplePayload.data.value[0];

describe("listCompanies", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("requests /companies and returns the companies keyed by id, labeled by name, sorted by label", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, {
        value: [
          { ...company, id: "0c2a7d4e-e60b-ef11-9f8e-6045bdc8c192", name: "cronus test" },
          { ...company, id: "1d3b8e5f-e60b-ef11-9f8e-6045bdc8c192", name: "My Company" },
          company,
        ],
      });

    const { result } = await invokeDataSource(listCompanies, { connection });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      { key: "f1678e37-e50b-ef11-9f8e-6045bdc8c192", label: "CRONUS USA, Inc." },
      { key: "1d3b8e5f-e60b-ef11-9f8e-6045bdc8c192", label: "My Company" },
      { key: "0c2a7d4e-e60b-ef11-9f8e-6045bdc8c192", label: "cronus test" },
    ]);
  });

  test("returns an empty result for an empty reply", async () => {
    const scope = nock(HOST).get(LIST_PATH).reply(200, { value: [] });

    const { result } = await invokeDataSource(listCompanies, { connection });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([]);
  });

  test("rejects when Business Central answers 401", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .reply(401, {
        error: { code: "Unauthorized", message: "The credentials provided are incorrect" },
      });

    await expect(invokeDataSource(listCompanies, { connection })).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
