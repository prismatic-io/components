import { util } from "@prismatic-io/spectral";
import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { MAX_LIMIT } from "../../../constants";
import { listVariantsGqlExamplePayload } from "../../../examplePayloads";
import { listVariantsInputs } from "../../../inputsGql";
import { listVariantsGql } from "./listVariantsGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const { productVariants, pageInfo } = listVariantsGqlExamplePayload.data;

const page = (hasNextPage: boolean, endCursor: string | null) => ({
  data: { productVariants: { nodes: productVariants, pageInfo: { hasNextPage, endCursor } } },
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

describe("List Variants", () => {
  test("filters by product and sends Limit and the cursor, returning nodes and page info", async () => {
    const { sent, scope } = capturePages([page(pageInfo.hasNextPage, pageInfo.endCursor)]);

    const { result } = await invoke(listVariantsGql, {
      shopifyConnection,
      productId: "108828309",
      getAlldata: false,
      pagination: { limit: 10, endCursor: "abc" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent).toEqual([{ query: "product_id:108828309", first: 10, cursor: "abc" }]);
    expect(result).toEqual(listVariantsGqlExamplePayload);
  });

  test("sends first 0 and no cursor when Pagination is left blank", async () => {
    const { sent, scope } = capturePages([page(false, null)]);

    await invoke(listVariantsGql, {
      shopifyConnection,
      productId: "108828309",
      getAlldata: false,
      pagination: { limit: util.types.toNumber(""), endCursor: undefined },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent).toEqual([{ query: "product_id:108828309", first: 0 }]);
  });

  test("follows every page when Fetch All is on", async () => {
    const { sent, scope } = capturePages([page(true, "c1"), page(false, null)]);

    const { result } = await invoke(listVariantsGql, {
      shopifyConnection,
      productId: "108828309",
      getAlldata: true,
      pagination: { limit: 10, endCursor: "ignored" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent).toEqual([
      { query: "product_id:108828309", first: MAX_LIMIT },
      { query: "product_id:108828309", first: MAX_LIMIT, cursor: "c1" },
    ]);
    expect(result.data.productVariants).toEqual([...productVariants, ...productVariants]);
  });

  test("rejects a Product ID with search syntax before it reaches the search query", () => {
    expect(() => listVariantsInputs.productId.clean('1 OR title:"x"')).toThrow(
      "Product ID must be a numeric ID or a Shopify GID, such as 108828309 or gid://shopify/Product/108828309.",
    );
  });

  test("reduces a product GID to its numeric ID for the search query", () => {
    expect(listVariantsInputs.productId.clean("gid://shopify/Product/108828309")).toBe("108828309");
  });

  test("fails on a GraphQL error", async () => {
    nock(BASE)
      .post(PATH)
      .reply(200, {
        errors: [{ message: "Variable $first of type Int! was provided invalid value" }],
      });

    await expect(
      invoke(listVariantsGql, {
        shopifyConnection,
        productId: "108828309",
        getAlldata: false,
        pagination: { limit: 10, endCursor: undefined },
      }),
    ).rejects.toThrow("Variable $first");
  });
});
