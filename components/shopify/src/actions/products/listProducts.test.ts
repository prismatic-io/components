import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { DEFAULT_REST_PAGE_LIMIT, MAX_LIMIT } from "../../constants";
import { getProductExamplePayload } from "../../examplePayloads";
import { listProducts } from "./listProducts";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const product = getProductExamplePayload.graphql.data.product;
const mappedProduct = getProductExamplePayload.restMap.data.product;

const page = (hasNextPage: boolean, endCursor: string | null) => ({
  data: { products: { nodes: [product], pageInfo: { hasNextPage, endCursor } } },
});

const capturePages = (replies: ReturnType<typeof page>[]) => {
  const sent: Record<string, unknown>[] = [];
  let scope = nock(BASE);
  for (const reply of replies) {
    scope = scope
      .post(PATH, (body: { variables: Record<string, unknown> }) => {
        sent.push(body.variables);
        return true;
      })
      .reply(200, reply);
  }
  return { sent, scope };
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("List Products", () => {
  test("sends Limit and the page cursor and returns the mapped page with the next cursor", async () => {
    const { sent, scope } = capturePages([page(true, "next-cursor")]);

    const { result } = await invoke(listProducts, {
      shopifyConnection,
      getAlldata: false,
      pagination: { limit: "5", pageInfo: "abc" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent).toEqual([{ first: 5, cursor: "abc" }]);
    expect(result.data).toEqual({
      data: { products: [mappedProduct] },
      pagination: { next: { page_info: "next-cursor", rel: "next" } },
      pageInfo: "next-cursor",
      rel: 'rel="next"',
    });
  });

  test("uses the default page size and no cursor when Pagination is left blank", async () => {
    const { sent, scope } = capturePages([page(false, null)]);

    const { result } = await invoke(listProducts, {
      shopifyConnection,
      getAlldata: false,
      pagination: { limit: undefined, pageInfo: undefined },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent).toEqual([{ first: DEFAULT_REST_PAGE_LIMIT }]);
    expect(result.data).toMatchObject({ pagination: null, pageInfo: null, rel: null });
  });

  test("follows every page when Fetch All is on", async () => {
    const { sent, scope } = capturePages([page(true, "c1"), page(false, null)]);

    const { result } = await invoke(listProducts, {
      shopifyConnection,
      getAlldata: true,
      pagination: { limit: "5", pageInfo: "ignored" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent).toEqual([{ first: MAX_LIMIT }, { first: MAX_LIMIT, cursor: "c1" }]);
    expect(result.data).toMatchObject({ data: { products: [mappedProduct, mappedProduct] } });
  });

  test("fails on an HTTP error", async () => {
    nock(BASE).post(PATH).reply(500, "Internal Server Error");

    await expect(
      invoke(listProducts, {
        shopifyConnection,
        getAlldata: false,
        pagination: { limit: "5", pageInfo: "" },
      }),
    ).rejects.toThrow();
  });
});
