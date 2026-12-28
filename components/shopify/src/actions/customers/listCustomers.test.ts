import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { DEFAULT_REST_PAGE_LIMIT, MAX_LIMIT } from "../../constants";
import { listCustomersExamplePayload } from "../../examplePayloads";
import { listCustomers } from "./listCustomers";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const customersReply = (hasNextPage: boolean, endCursor: string | null) => ({
  data: {
    customers: {
      nodes: listCustomersExamplePayload.graphql.data.customers,
      pageInfo: { hasNextPage, endCursor },
    },
  },
});

const captureVariables = (reply: unknown) => {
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

describe("List Customers", () => {
  test("sends Limit and the page cursor, and returns customers mapped to the REST shape", async () => {
    const { sent, scope } = captureVariables(customersReply(true, "next-cursor"));

    const { result } = await invoke(listCustomers, {
      shopifyConnection,
      getAlldata: false,
      pagination: { limit: "5", pageInfo: "prev-cursor" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: 5, cursor: "prev-cursor" });
    expect(result.data).toEqual({
      data: listCustomersExamplePayload.restMap.data.data,
      pagination: { next: { page_info: "next-cursor", rel: "next" } },
      pageInfo: "next-cursor",
      rel: 'rel="next"',
    });
  });

  test("falls back to the default page size and no cursor when the optional inputs are blank", async () => {
    const { sent, scope } = captureVariables(customersReply(false, null));

    const { result } = await invoke(listCustomers, {
      shopifyConnection,
      getAlldata: false,
      pagination: { limit: undefined, pageInfo: undefined },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: DEFAULT_REST_PAGE_LIMIT });
    expect(result.data).toMatchObject({ pagination: null, pageInfo: null, rel: null });
  });

  test("asks for the largest page when Fetch All is on", async () => {
    const { sent, scope } = captureVariables(customersReply(false, null));

    await invoke(listCustomers, {
      shopifyConnection,
      getAlldata: true,
      pagination: { limit: "5", pageInfo: "prev-cursor" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: MAX_LIMIT });
  });

  test("surfaces an HTTP error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(401, { errors: "[API] Invalid API key or access token" });

    await expect(
      invoke(listCustomers, {
        shopifyConnection,
        getAlldata: false,
        pagination: { limit: undefined, pageInfo: undefined },
      }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
