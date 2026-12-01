import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { listMetafieldsGql } from "./listMetafieldsGql";

const BASE = "https://test-store.myshopify.com";
const PATH = "/admin/api/unstable/graphql.json";
const RESOURCE = "gid://shopify/Product/108828309";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const metafield = (id: number) => ({
  id: `gid://shopify/Metafield/${id}`,
  namespace: "custom",
  key: `key_${id}`,
  value: "value",
  type: "single_line_text_field",
});

const page = (ids: number[], hasNextPage: boolean, endCursor: string | null) => ({
  data: {
    metafields: {
      nodes: ids.map(metafield),
      pageInfo: { hasNextPage, endCursor },
    },
  },
});

const requestsPageAfter =
  (cursor: string) => (body: { query?: string; variables?: Record<string, unknown> }) =>
    typeof body.query === "string" &&
    /\$cursor\b/.test(body.query) &&
    body.variables?.cursor === cursor;

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("listMetafieldsGql", () => {
  test("Fetch All requests the next page with the cursor of the previous one", async () => {
    nock(BASE)
      .post(PATH, (body) => body.variables?.cursor === undefined)
      .reply(200, page([1, 2], true, "cursor-1"));
    nock(BASE)
      .post(PATH, requestsPageAfter("cursor-1"))
      .reply(200, page([3], false, null));

    const { result } = await invoke(listMetafieldsGql, {
      shopifyConnection,
      resource: RESOURCE,
      getAlldata: true,
      pagination: { limit: 50, endCursor: "" },
    });

    const data = (result as unknown as { data: { metafields: { id: string }[] } }).data;
    expect(data.metafields.map((m) => m.id)).toEqual([
      "gid://shopify/Metafield/1",
      "gid://shopify/Metafield/2",
      "gid://shopify/Metafield/3",
    ]);
    expect(nock.isDone()).toBe(true);
  });

  test("a manual page offset cursor reaches the query", async () => {
    nock(BASE)
      .post(PATH, requestsPageAfter("cursor-7"))
      .reply(200, page([8], false, null));

    const { result } = await invoke(listMetafieldsGql, {
      shopifyConnection,
      resource: RESOURCE,
      getAlldata: false,
      pagination: { limit: 1, endCursor: "cursor-7" },
    });

    const data = (result as unknown as { data: { metafields: { id: string }[] } }).data;
    expect(data.metafields.map((m) => m.id)).toEqual(["gid://shopify/Metafield/8"]);
    expect(nock.isDone()).toBe(true);
  });
});
