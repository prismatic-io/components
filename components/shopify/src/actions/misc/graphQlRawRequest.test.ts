import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { graphQlRawRequest } from "./graphQlRawRequest";

const BASE = "https://test-store.myshopify.com";

const connection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("Raw Request (GraphQL)", () => {
  test("posts the query with merged variables to the chosen API version and returns data untouched", async () => {
    const query = "query GetProduct($id: ID!, $first: Int!) { product(id: $id) { id } }";
    const data = { product: { id: "gid://shopify/Product/1" } };
    const sent: { query?: string; variables?: Record<string, unknown> } = {};
    const scope = nock(BASE, { reqheaders: { "x-shopify-access-token": "shpat_test" } })
      .post(
        "/admin/api/2025-01/graphql.json",
        (body: { query?: string; variables?: Record<string, unknown> }) => {
          sent.query = body.query;
          sent.variables = body.variables;
          return true;
        },
      )
      .reply(200, { data });

    const { result } = await invoke(graphQlRawRequest, {
      connection,
      apiVersion: "2025-01",
      query,
      variables: { id: "gid://shopify/Product/0", first: "1" },
      variablesObject: { id: "gid://shopify/Product/1" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.query).toBe(query);
    expect(sent.variables).toEqual({ id: "gid://shopify/Product/1", first: "1" });
    expect(result).toEqual({ data });
  });

  test("fails with the GraphQL error message when Shopify rejects the query", async () => {
    const scope = nock(BASE)
      .post("/admin/api/2025-01/graphql.json")
      .reply(200, {
        errors: [{ message: "Field \x27nope\x27 doesn\x27t exist on type \x27QueryRoot\x27" }],
      });

    await expect(
      invoke(graphQlRawRequest, {
        connection,
        apiVersion: "2025-01",
        query: "{ nope }",
        variables: {},
        variablesObject: {},
      }),
    ).rejects.toThrow("doesn\x27t exist on type");
    expect(scope.isDone()).toBe(true);
  });
});
