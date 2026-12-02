import { createConnection, invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../connections";
import { getAccountExamplePayload } from "../examplePayloads";
import { selectAccount } from "./selectAccount";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/accounts`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const account = getAccountExamplePayload.data;

describe("selectAccount", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("requests the company's accounts and returns them keyed by id, labeled `number - displayName`, sorted by label", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, {
        value: [
          {
            ...account,
            id: "3367f331-e60b-ef11-9f8e-6045bdc8c192",
            number: "40000",
            displayName: "Income Statement",
          },
          account,
          {
            ...account,
            id: "4478a442-e60b-ef11-9f8e-6045bdc8c192",
            number: "20000",
            displayName: "Liabilities",
          },
        ],
      });

    const { result } = await invokeDataSource(selectAccount, { connection, companyId: COMPANY_ID });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      { key: "2256e220-e60b-ef11-9f8e-6045bdc8c192", label: "10000 - Balance Sheet" },
      { key: "4478a442-e60b-ef11-9f8e-6045bdc8c192", label: "20000 - Liabilities" },
      { key: "3367f331-e60b-ef11-9f8e-6045bdc8c192", label: "40000 - Income Statement" },
    ]);
  });

  test("returns an empty result for an empty reply", async () => {
    const scope = nock(HOST).get(LIST_PATH).reply(200, { value: [] });

    const { result } = await invokeDataSource(selectAccount, { connection, companyId: COMPANY_ID });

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
      invokeDataSource(selectAccount, { connection, companyId: COMPANY_ID }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
