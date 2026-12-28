import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../connections";
import { rawRequest } from "./rawRequest";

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

describe("Raw Request (REST)", () => {
  test("forwards method, path, body and the access token, and returns the response untouched", async () => {
    const reply = { product: { id: 1, title: "Updated" } };
    const sent: { body?: unknown } = {};
    const scope = nock(BASE, {
      reqheaders: {
        "x-shopify-access-token": "shpat_test",
        "content-type": /application\/json/,
        "x-custom": "yes",
      },
    })
      .put("/admin/api/2025-01/products/1.json", (body: unknown) => {
        sent.body = body;
        return true;
      })
      .query({ fields: "id" })
      .reply(200, reply);

    const { result } = await invoke(rawRequest, {
      connection,
      apiVersion: "2025-01",
      returnHeaders: false,
      url: "/products/1.json",
      method: "PUT",
      data: { product: { title: "Updated" } },
      queryParams: [{ key: "fields", value: "id" }],
      headers: [{ key: "X-Custom", value: "yes" }],
    } as never);

    expect(scope.isDone()).toBe(true);
    expect(sent.body).toEqual({ product: { title: "Updated" } });
    expect(result).toEqual({ data: reply });
  });
});
