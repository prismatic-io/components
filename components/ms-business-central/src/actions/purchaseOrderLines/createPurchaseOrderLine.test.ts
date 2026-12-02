import { util } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { createPurchaseOrderLineExamplePayload } from "../../examplePayloads";
import { createPurchaseOrderLine } from "./createPurchaseOrderLine";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const LINES_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/purchaseOrderLines`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = createPurchaseOrderLineExamplePayload.data;

describe("createPurchaseOrderLine request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("posts every field, with inputs winning over Additional Properties, when every optional input is filled", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      documentId: fixture.documentId,
      itemId: fixture.itemId,
      accountId: fixture.accountId,
      lineType: "Item",
      lineObjectNumber: "1996-S",
      description: "ATLANTA Whiteboard, base",
      quantity: 12,
      directUnitCost: 1397.3,
      additionalProperties: {
        itemVariantId: fixture.itemVariantId,
        locationId: fixture.locationId,
        description: "Overridden by the Description input",
      },
    };

    const scope = nock(HOST)
      .post(LINES_PATH, {
        itemVariantId: fixture.itemVariantId,
        locationId: fixture.locationId,
        documentId: fixture.documentId,
        itemId: fixture.itemId,
        accountId: fixture.accountId,
        lineType: "Item",
        lineObjectNumber: "1996-S",
        description: "ATLANTA Whiteboard, base",
        quantity: 12,
        directUnitCost: 1397.3,
      })
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(201, fixture);

    const { result } = await invoke(createPurchaseOrderLine, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("posts only documentId when every optional input is omitted", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      documentId: fixture.documentId,
      itemId: undefined,
      accountId: undefined,
      lineType: undefined,
      lineObjectNumber: undefined,
      description: undefined,
      quantity: undefined,
      directUnitCost: undefined,
      additionalProperties: util.types.toObject(undefined),
    };

    const scope = nock(HOST)
      .post(LINES_PATH, { documentId: fixture.documentId })
      .reply(201, fixture);

    const { result } = await invoke(createPurchaseOrderLine, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("drops an Additional Properties key whose named input is blank (current behavior)", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      documentId: fixture.documentId,
      itemId: undefined,
      accountId: undefined,
      lineType: undefined,
      lineObjectNumber: undefined,
      description: undefined,
      quantity: undefined,
      directUnitCost: undefined,
      additionalProperties: {
        description: "ATLANTA Whiteboard, base",
        locationId: fixture.locationId,
      },
    };

    const scope = nock(HOST)
      .post(LINES_PATH, { locationId: fixture.locationId, documentId: fixture.documentId })
      .reply(201, fixture);

    const { result } = await invoke(createPurchaseOrderLine, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 400", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      documentId: fixture.documentId,
      itemId: undefined,
      accountId: undefined,
      lineType: undefined,
      lineObjectNumber: undefined,
      description: undefined,
      quantity: undefined,
      directUnitCost: undefined,
      additionalProperties: util.types.toObject(undefined),
    };

    const scope = nock(HOST)
      .post(LINES_PATH)
      .reply(400, { error: { code: "BadRequest", message: "Invalid document" } });

    await expect(invoke(createPurchaseOrderLine, params)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
