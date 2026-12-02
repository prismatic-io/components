import { createConnection, invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../connections";
import { getPurchaseReceiptLineExamplePayload } from "../examplePayloads";
import { selectPurchaseReceiptLine } from "./selectPurchaseReceiptLine";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/purchaseReceiptLines`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const line = getPurchaseReceiptLineExamplePayload.data;

describe("selectPurchaseReceiptLine", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("requests the company's purchase receipt lines and returns them keyed by id, labeled `sequence - description`, sorted by label", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, {
        value: [
          {
            ...line,
            id: "ee9ecad1-44e3-ea11-bb43-000d3a2feca1",
            sequence: 30000,
            description: "PARIS Guest Chair, black",
          },
          line,
          {
            ...line,
            id: "ffafdbe2-44e3-ea11-bb43-000d3a2feca1",
            sequence: 20000,
            description: "ATLANTA Whiteboard, base",
          },
        ],
      });

    const { result } = await invokeDataSource(selectPurchaseReceiptLine, {
      connection,
      companyId: COMPANY_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      { key: "dd8db9c0-44e3-ea11-bb43-000d3a2feca1", label: "10000 - ATHENS Desk" },
      { key: "ffafdbe2-44e3-ea11-bb43-000d3a2feca1", label: "20000 - ATLANTA Whiteboard, base" },
      { key: "ee9ecad1-44e3-ea11-bb43-000d3a2feca1", label: "30000 - PARIS Guest Chair, black" },
    ]);
  });

  test("returns an empty result for an empty reply", async () => {
    const scope = nock(HOST).get(LIST_PATH).reply(200, { value: [] });

    const { result } = await invokeDataSource(selectPurchaseReceiptLine, {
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
      invokeDataSource(selectPurchaseReceiptLine, { connection, companyId: COMPANY_ID }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
