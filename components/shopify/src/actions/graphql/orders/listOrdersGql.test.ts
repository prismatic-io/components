import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { MAX_LIMIT } from "../../../constants";
import { listOrdersGqlExamplePayload } from "../../../examplePayloads";
import { listOrdersGql } from "./listOrdersGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const { orders, pageInfo } = listOrdersGqlExamplePayload.data;

const ordersReply = { data: { orders: { nodes: orders, pageInfo } } };

const captureVariables = (reply: object) => {
  const sent: { variables?: Record<string, unknown> } = {};
  const scope = nock(BASE)
    .post(PATH, (body: { variables?: Record<string, unknown> }) => {
      sent.variables = body.variables;
      return true;
    })
    .reply(200, reply);
  return { sent, scope };
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("List Orders", () => {
  test("sends the query, limit and cursor and returns the orders with their page info", async () => {
    const { sent, scope } = captureVariables(ordersReply);

    const { result } = await invoke(listOrdersGql, {
      shopifyConnection,
      query: "updated_at:>2019-12-01",
      getAlldata: false,
      pagination: { limit: 5, endCursor: "cursor-1" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      first: 5,
      cursor: "cursor-1",
      query: "updated_at:>2019-12-01",
    });
    expect(result.data).toEqual(listOrdersGqlExamplePayload.data);
  });

  test("asks for the maximum page size without a cursor when Fetch All is on", async () => {
    const { sent, scope } = captureVariables(ordersReply);

    await invoke(listOrdersGql, {
      shopifyConnection,
      query: undefined,
      getAlldata: true,
      pagination: { limit: 5, endCursor: "cursor-1" },
    } as never);

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: MAX_LIMIT });
  });

  test("sends only the default page size when every optional input is blank", async () => {
    const { sent, scope } = captureVariables(ordersReply);

    await invoke(listOrdersGql, {
      shopifyConnection,
      query: undefined,
      getAlldata: false,
    } as never);

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: 50 });
  });

  test("fails when Shopify answers with an HTTP error", async () => {
    nock(BASE).post(PATH).reply(500, { errors: "Internal Server Error" });

    await expect(
      invoke(listOrdersGql, {
        shopifyConnection,
        query: "",
        getAlldata: false,
        pagination: { limit: 5, endCursor: "" },
      }),
    ).rejects.toThrow();
  });
});
