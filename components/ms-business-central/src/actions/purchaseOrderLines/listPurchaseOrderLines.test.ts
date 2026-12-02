import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { listPurchaseOrderLinesExamplePayload } from "../../examplePayloads";
import { listPurchaseOrderLines } from "./listPurchaseOrderLines";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const PURCHASE_ORDER_ID = listPurchaseOrderLinesExamplePayload.data.value[0].documentId;
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/purchaseOrders(${PURCHASE_ORDER_ID})/purchaseOrderLines`;
const NEXT_LINK = `${HOST}${LIST_PATH}?$skiptoken=page-2`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = listPurchaseOrderLinesExamplePayload.data;

describe("listPurchaseOrderLines request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("sends every OData parameter when every optional input is filled (current behavior)", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseOrderId: PURCHASE_ORDER_ID,
      fetchAll: false,
      odataQueryParams: {
        $filter: "lineType eq 'Item'",
        $select: "id,sequence,description",
        $expand: "item",
        $orderBy: "sequence desc",
        $top: "10",
        $skip: "5",
        $count: true,
        $search: "Whiteboard",
        $format: "json",
        $skipToken: "token-1",
      },
    };

    const scope = nock(HOST)
      .get(LIST_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .query({
        $filter: "lineType eq 'Item'",
        $select: "id,sequence,description",
        $expand: "item",
        $orderBy: "sequence desc",
        $top: "10",
        $skip: "5",
        $count: "true",
        $search: "Whiteboard",
        $format: "json",
        $skipToken: "token-1",
      })
      .reply(200, fixture);

    const { result } = await invoke(listPurchaseOrderLines, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("sends only $count=false when every optional input is omitted (current behavior)", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseOrderId: PURCHASE_ORDER_ID,
      fetchAll: false,
      odataQueryParams: {
        $filter: undefined,
        $select: undefined,
        $expand: undefined,
        $orderBy: undefined,
        $top: undefined,
        $skip: undefined,
        $count: false,
        $search: undefined,
        $format: undefined,
        $skipToken: undefined,
      },
    };

    const scope = nock(HOST).get(LIST_PATH).query({ $count: "false" }).reply(200, fixture);

    const { result } = await invoke(listPurchaseOrderLines, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("follows @odata.nextLink across two pages when fetchAll is true (current behavior)", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseOrderId: PURCHASE_ORDER_ID,
      fetchAll: true,
      odataQueryParams: {
        $filter: "lineType eq 'Item'",
        $select: "id,sequence,description",
        $expand: "item",
        $orderBy: "sequence desc",
        $top: "2",
        $skip: "5",
        $count: true,
        $search: "Whiteboard",
        $format: "json",
        $skipToken: "token-1",
      },
    };
    const firstPage = {
      ...fixture,
      value: fixture.value.slice(0, 1),
      "@odata.nextLink": NEXT_LINK,
    };
    const secondPage = { ...fixture };

    const first = nock(HOST)
      .get(LIST_PATH)
      .query({
        $filter: "lineType eq 'Item'",
        $select: "id,sequence,description",
        $expand: "item",
        $orderBy: "sequence desc",
        $top: "2",
        $skip: "5",
        $count: "true",
        $search: "Whiteboard",
        $format: "json",
        $skipToken: "token-1",
      })
      .reply(200, firstPage);
    const second = nock(HOST).get(LIST_PATH).query({ $skiptoken: "page-2" }).reply(200, secondPage);

    const { result } = await invoke(listPurchaseOrderLines, params);

    expect(first.isDone()).toBe(true);
    expect(second.isDone()).toBe(true);
    expect(result).toEqual({ data: { value: [fixture.value[0], ...fixture.value] } });
  });

  test("sends no OData parameter when the odataQueryParams group is absent", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseOrderId: PURCHASE_ORDER_ID,
      fetchAll: false,
    };

    const scope = nock(HOST).get(LIST_PATH).reply(200, fixture);

    const { result } = await invoke(listPurchaseOrderLines, params as never);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 400", async () => {
    const params = {
      connection,
      companyId: COMPANY_ID,
      purchaseOrderId: PURCHASE_ORDER_ID,
      fetchAll: false,
      odataQueryParams: {
        $filter: undefined,
        $select: undefined,
        $expand: undefined,
        $orderBy: undefined,
        $top: undefined,
        $skip: undefined,
        $count: false,
        $search: undefined,
        $format: undefined,
        $skipToken: undefined,
      },
    };

    const scope = nock(HOST)
      .get(LIST_PATH)
      .query(true)
      .reply(400, { error: { code: "BadRequest", message: "Invalid filter" } });

    await expect(invoke(listPurchaseOrderLines, params)).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
