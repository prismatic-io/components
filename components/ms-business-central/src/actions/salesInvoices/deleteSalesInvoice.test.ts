import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { deleteSalesInvoiceExamplePayload } from "../../examplePayloads";
import { deleteSalesInvoice } from "./deleteSalesInvoice";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const RECORD_ID = "5d115c9c-44e3-ea11-bb43-000d3a2feca1";
const RECORD_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/salesInvoices(${RECORD_ID})`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const params = { connection, companyId: COMPANY_ID, salesInvoiceId: RECORD_ID };

describe("deleteSalesInvoice", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("deletes the sales invoice and returns the standard delete record", async () => {
    const scope = nock(HOST)
      .delete(RECORD_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(204);

    const { result } = await invoke(deleteSalesInvoice, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({
      data: { success: true, id: RECORD_ID, message: "Sales invoice deleted successfully" },
    });
  });

  test("the example payload is the same delete record", () => {
    expect(deleteSalesInvoiceExamplePayload.data).toEqual({
      success: true,
      id: expect.any(String),
      message: "Sales invoice deleted successfully",
    });
  });

  test("rejects when Business Central answers with an error", async () => {
    nock(HOST)
      .delete(RECORD_PATH)
      .reply(404, {
        error: { code: "BadRequest_NotFound", message: "The sales invoice does not exist." },
      });

    await expect(invoke(deleteSalesInvoice, params)).rejects.toThrow();
  });
});
