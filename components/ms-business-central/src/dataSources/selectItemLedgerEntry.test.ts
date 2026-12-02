import { createConnection, invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../connections";
import { getItemLedgerEntryExamplePayload } from "../examplePayloads";
import { selectItemLedgerEntry } from "./selectItemLedgerEntry";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/itemLedgerEntries`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const entry = getItemLedgerEntryExamplePayload.data;

describe("selectItemLedgerEntry", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("requests the company's item ledger entries and returns them keyed by id, labeled `documentNumber - description`, sorted by label", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, {
        value: [
          {
            ...entry,
            id: "66c98f46-52ff-eb11-bb76-000d3a220646",
            documentNumber: "S-SHPT102002",
            description: "PARIS Guest Chair, black",
          },
          entry,
          {
            ...entry,
            id: "55b87e35-52ff-eb11-bb76-000d3a220646",
            documentNumber: "P-RCPT107001",
            description: "ATHENS Desk",
          },
        ],
      });

    const { result } = await invokeDataSource(selectItemLedgerEntry, {
      connection,
      companyId: COMPANY_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      { key: "55b87e35-52ff-eb11-bb76-000d3a220646", label: "P-RCPT107001 - ATHENS Desk" },
      { key: "44a76d24-52ff-eb11-bb76-000d3a220646", label: "S-SHPT102001 - AMSTERDAM Lamp" },
      {
        key: "66c98f46-52ff-eb11-bb76-000d3a220646",
        label: "S-SHPT102002 - PARIS Guest Chair, black",
      },
    ]);
  });

  test("returns an empty result for an empty reply", async () => {
    const scope = nock(HOST).get(LIST_PATH).reply(200, { value: [] });

    const { result } = await invokeDataSource(selectItemLedgerEntry, {
      connection,
      companyId: COMPANY_ID,
    });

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
      invokeDataSource(selectItemLedgerEntry, { connection, companyId: COMPANY_ID }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
