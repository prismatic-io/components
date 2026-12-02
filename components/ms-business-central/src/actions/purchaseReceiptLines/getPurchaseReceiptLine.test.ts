import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { getPurchaseReceiptLineExamplePayload } from "../../examplePayloads";
import { getPurchaseReceiptLine } from "./getPurchaseReceiptLine";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const PURCHASE_RECEIPT_LINE_ID = getPurchaseReceiptLineExamplePayload.data.id;
const LINE_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/purchaseReceiptLines(${PURCHASE_RECEIPT_LINE_ID})`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = getPurchaseReceiptLineExamplePayload.data;

describe("getPurchaseReceiptLine request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("gets the purchase receipt line by ID and returns the response body as data", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseReceiptLineId: PURCHASE_RECEIPT_LINE_ID,
    };

    const scope = nock(HOST)
      .get(LINE_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, fixture);

    const { result } = await invoke(getPurchaseReceiptLine, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 404", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseReceiptLineId: PURCHASE_RECEIPT_LINE_ID,
    };

    const scope = nock(HOST)
      .get(LINE_PATH)
      .reply(404, { error: { code: "BadRequest_NotFound", message: "Not found" } });

    await expect(invoke(getPurchaseReceiptLine, params)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
