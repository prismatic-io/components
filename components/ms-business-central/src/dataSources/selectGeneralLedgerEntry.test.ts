import { createConnection, invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../connections";
import { getGeneralLedgerEntryExamplePayload } from "../examplePayloads";
import { selectGeneralLedgerEntry } from "./selectGeneralLedgerEntry";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/generalLedgerEntries`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const entry = getGeneralLedgerEntryExamplePayload.data;

describe("selectGeneralLedgerEntry", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("requests the company's general ledger entries and returns them keyed by id, labeled `documentNumber - description`, sorted by label", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, {
        value: [
          { ...entry, id: "bff9d6fe-44e3-ea11-bb43-000d3a2feca1", documentNumber: "PS-INV103002" },
          {
            ...entry,
            id: "aee8c5ed-44e3-ea11-bb43-000d3a2feca1",
            documentNumber: "G00001",
            description: "Opening Entry",
          },
          entry,
        ],
      });

    const { result } = await invokeDataSource(selectGeneralLedgerEntry, {
      connection,
      companyId: COMPANY_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      { key: "aee8c5ed-44e3-ea11-bb43-000d3a2feca1", label: "G00001 - Opening Entry" },
      { key: "9dd7b4dc-44e3-ea11-bb43-000d3a2feca1", label: "PS-INV103001 - Sales Invoice" },
      { key: "bff9d6fe-44e3-ea11-bb43-000d3a2feca1", label: "PS-INV103002 - Sales Invoice" },
    ]);
  });

  test("returns an empty result for an empty reply", async () => {
    const scope = nock(HOST).get(LIST_PATH).reply(200, { value: [] });

    const { result } = await invokeDataSource(selectGeneralLedgerEntry, {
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
      invokeDataSource(selectGeneralLedgerEntry, { connection, companyId: COMPANY_ID }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
