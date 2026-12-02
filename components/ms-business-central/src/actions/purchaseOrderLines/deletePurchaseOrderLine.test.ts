import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { deletePurchaseOrderLineExamplePayload } from "../../examplePayloads";
import { deletePurchaseOrderLine } from "./deletePurchaseOrderLine";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const RECORD_ID = "5d115c9c-44e3-ea11-bb43-000d3a2feca1";
const RECORD_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/purchaseOrderLines(${RECORD_ID})`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const params = { connection, companyId: COMPANY_ID, purchaseOrderLineId: RECORD_ID };

describe("deletePurchaseOrderLine", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("deletes the purchase order line and returns the standard delete record", async () => {
    const scope = nock(HOST)
      .delete(RECORD_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(204);

    const { result } = await invoke(deletePurchaseOrderLine, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({
      data: { success: true, id: RECORD_ID, message: "Purchase order line deleted successfully" },
    });
  });

  test("the example payload is the same delete record", () => {
    expect(deletePurchaseOrderLineExamplePayload.data).toEqual({
      success: true,
      id: expect.any(String),
      message: "Purchase order line deleted successfully",
    });
  });

  test("rejects when Business Central answers with an error", async () => {
    nock(HOST)
      .delete(RECORD_PATH)
      .reply(404, {
        error: { code: "BadRequest_NotFound", message: "The purchase order line does not exist." },
      });

    await expect(invoke(deletePurchaseOrderLine, params)).rejects.toThrow();
  });
});
