import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { DEFAULT_REST_PAGE_LIMIT, MAX_LIMIT } from "../../constants";
import { listDraftOrdersExamplePayload } from "../../examplePayloads";
import { listDraftOrders } from "./listDraftOrders";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const draftOrdersReply = (hasNextPage: boolean, endCursor: string | null) => ({
  data: {
    draftOrders: {
      nodes: listDraftOrdersExamplePayload.graphql.data.draftOrders,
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

describe("List Draft Orders", () => {
  test("sends Limit and the page cursor, and returns draft orders mapped to the REST shape", async () => {
    const { sent, scope } = captureVariables(draftOrdersReply(true, "next-cursor"));

    const { result } = await invoke(listDraftOrders, {
      shopifyConnection,
      getAlldata: false,
      pagination: { limit: "5", pageInfo: "prev-cursor" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: 5, cursor: "prev-cursor" });
    const [sample] = listDraftOrdersExamplePayload.graphql.data.draftOrders;
    expect(result.data).toEqual({
      data: {
        draft_orders: [
          expect.objectContaining({
            id: 1234567890123,
            admin_graphql_api_id: sample.id,
            email: sample.email,
          }),
        ],
      },
      pagination: { next: { page_info: "next-cursor", rel: "next" } },
      pageInfo: "next-cursor",
      rel: 'rel="next"',
    });
  });

  test("falls back to the default page size and no cursor when the optional inputs are blank", async () => {
    const { sent, scope } = captureVariables(draftOrdersReply(false, null));

    const { result } = await invoke(listDraftOrders, {
      shopifyConnection,
      getAlldata: false,
      pagination: { limit: undefined, pageInfo: undefined },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ first: DEFAULT_REST_PAGE_LIMIT });
    expect(result.data).toMatchObject({ pagination: null, pageInfo: null, rel: null });
  });

  test("asks for the largest page when Fetch All is on", async () => {
    const { sent, scope } = captureVariables(draftOrdersReply(false, null));

    await invoke(listDraftOrders, {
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
      invoke(listDraftOrders, {
        shopifyConnection,
        getAlldata: false,
        pagination: { limit: undefined, pageInfo: undefined },
      }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
