import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { postPurchaseInvoiceExamplePayload } from "../../examplePayloads";
import { postPurchaseInvoice } from "./postPurchaseInvoice";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const PURCHASE_INVOICE_ID = "5d115c9c-44e3-ea11-bb43-000d3a2feca1";
const POST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/purchaseInvoices(${PURCHASE_INVOICE_ID})/Microsoft.NAV.post`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const params = { connection, companyId: COMPANY_ID, purchaseInvoiceId: PURCHASE_INVOICE_ID };

describe("postPurchaseInvoice", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("posts the purchase invoice with an empty body and returns the standard result record", async () => {
    const scope = nock(HOST)
      .post(POST_PATH, {})
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(204);

    const { result } = await invoke(postPurchaseInvoice, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({
      data: {
        success: true,
        id: PURCHASE_INVOICE_ID,
        message: "Purchase invoice posted successfully",
      },
    });
  });

  test("the example payload is the same result record", () => {
    expect(postPurchaseInvoiceExamplePayload.data).toEqual({
      success: true,
      id: expect.any(String),
      message: "Purchase invoice posted successfully",
    });
  });

  test("rejects when Business Central answers with an error", async () => {
    nock(HOST)
      .post(POST_PATH)
      .reply(400, { error: { code: "Application_DialogException" } });

    await expect(invoke(postPurchaseInvoice, params)).rejects.toThrow();
  });
});
