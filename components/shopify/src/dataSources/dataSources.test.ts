import { createConnection, invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../connections";
import { MAX_FULFILLMENTS_PER_ORDER, MAX_LIMIT } from "../constants";
import { selectFulfillmentOrdersInputs, selectFulfillmentsInputs } from "../inputs";
import { selectCollections } from "./selectCollections";
import { selectCustomers } from "./selectCustomers";
import { selectDraftOrders } from "./selectDraftOrders";
import { selectFulfillmentOrders } from "./selectFulfillmentOrders";
import { selectFulfillmentServices } from "./selectFulfillmentServices";
import { selectFulfillments } from "./selectFulfillments";
import { selectInventoryItems } from "./selectInventoryItems";
import { selectLocations } from "./selectLocations";
import { selectOrders } from "./selectOrders";
import { selectProductImages } from "./selectProductImages";
import { selectProducts } from "./selectProducts";
import { selectVariants } from "./selectVariants";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const lastPage = { hasNextPage: false, endCursor: null };

const page = (nodes: unknown[]) => ({ nodes, pageInfo: lastPage });

const replyOnce = (data: unknown) => {
  const sent: { variables?: Record<string, unknown> } = {};
  const scope = nock(BASE)
    .post(PATH, (body: { variables?: Record<string, unknown> }) => {
      sent.variables = body.variables;
      return true;
    })
    .reply(200, { data });
  return { sent, scope };
};

beforeEach(() => {
  nock.cleanAll();
  nock.disableNetConnect();
});

afterEach(() => {
  nock.enableNetConnect();
});

describe("data sources paged with fetchData", () => {
  const listCases = [
    {
      name: "Select Collection",
      run: (params: object) => invokeDataSource(selectCollections, params as never),
      params: {},
      reply: (nodes: unknown[]) => ({ collections: page(nodes) }),
      nodes: [
        { id: "gid://shopify/Collection/11", title: "Summer" },
        { id: "gid://shopify/Collection/12", title: "" },
      ],
      variables: { first: MAX_LIMIT },
      result: [
        { label: "Summer", key: "11" },
        { label: "Collection 12", key: "12" },
      ],
    },
    {
      name: "Select Customer",
      run: (params: object) => invokeDataSource(selectCustomers, params as never),
      params: {},
      reply: (nodes: unknown[]) => ({ customers: page(nodes) }),
      nodes: [{ id: "gid://shopify/Customer/21", email: "jane@example.com" }],
      variables: { first: MAX_LIMIT },
      result: [{ label: "jane@example.com - 21", key: "21" }],
    },
    {
      name: "Select Draft Order",
      run: (params: object) => invokeDataSource(selectDraftOrders, params as never),
      params: {},
      reply: (nodes: unknown[]) => ({ draftOrders: page(nodes) }),
      nodes: [
        { id: "gid://shopify/DraftOrder/31", name: "#D1" },
        { id: "gid://shopify/DraftOrder/32", name: "" },
      ],
      variables: { first: MAX_LIMIT },
      result: [
        { label: "#D1", key: "31" },
        { label: "Draft Order 32", key: "32" },
      ],
    },
    {
      name: "Select Fulfillment Order",
      run: (params: object) => invokeDataSource(selectFulfillmentOrders, params as never),
      params: { orderId: selectFulfillmentOrdersInputs.orderId.clean("450789469") },
      reply: (nodes: unknown[]) => ({ order: { fulfillmentOrders: page(nodes) } }),
      nodes: [{ id: "gid://shopify/FulfillmentOrder/41" }],
      variables: { orderId: "gid://shopify/Order/450789469", first: MAX_LIMIT },
      result: [{ label: "41", key: "41" }],
    },
    {
      name: "Select Inventory Item",
      run: (params: object) => invokeDataSource(selectInventoryItems, params as never),
      params: {},
      reply: (nodes: unknown[]) => ({ inventoryItems: page(nodes) }),
      nodes: [
        { id: "gid://shopify/InventoryItem/52", sku: "SKU-B" },
        { id: "gid://shopify/InventoryItem/51", sku: "" },
      ],
      variables: { first: MAX_LIMIT },
      result: [
        { label: "Item 51", key: "51" },
        { label: "SKU-B", key: "52" },
      ],
    },
    {
      name: "Select Location",
      run: (params: object) => invokeDataSource(selectLocations, params as never),
      params: {},
      reply: (nodes: unknown[]) => ({ locations: page(nodes) }),
      nodes: [{ id: "gid://shopify/Location/61", name: "Warehouse" }],
      variables: { first: MAX_LIMIT },
      result: [{ label: "Warehouse - 61", key: "61" }],
    },
    {
      name: "Select Order",
      run: (params: object) => invokeDataSource(selectOrders, params as never),
      params: {},
      reply: (nodes: unknown[]) => ({ orders: page(nodes) }),
      nodes: [{ id: "gid://shopify/Order/71", name: "#1001" }],
      variables: { first: MAX_LIMIT },
      result: [{ label: "#1001 - 71", key: "71" }],
    },
    {
      name: "Select Product Image",
      run: (params: object) => invokeDataSource(selectProductImages, params as never),
      params: { productId: "108828309" },
      reply: (nodes: unknown[]) => ({ product: { media: page(nodes) } }),
      nodes: [
        { id: "gid://shopify/MediaImage/82", alt: "Side" },
        { id: "gid://shopify/MediaImage/81", alt: "" },
      ],
      variables: { productId: "gid://shopify/Product/108828309", first: MAX_LIMIT },
      result: [
        { label: "Image 2", key: "81" },
        { label: "Side", key: "82" },
      ],
    },
    {
      name: "Select Product",
      run: (params: object) => invokeDataSource(selectProducts, params as never),
      params: {},
      reply: (nodes: unknown[]) => ({ products: page(nodes) }),
      nodes: [{ id: "gid://shopify/Product/91", title: "T-Shirt" }],
      variables: { first: MAX_LIMIT },
      result: [{ label: "T-Shirt", key: "91" }],
    },
    {
      name: "Select Variant",
      run: (params: object) => invokeDataSource(selectVariants, params as never),
      params: { productId: "gid://shopify/Product/108828309" },
      reply: (nodes: unknown[]) => ({ productVariants: page(nodes) }),
      nodes: [
        { id: "gid://shopify/ProductVariant/102", displayName: "T-Shirt - Large", title: "Large" },
        { id: "gid://shopify/ProductVariant/101", displayName: "", title: "Default Title" },
      ],
      variables: { query: "product_id:108828309", first: MAX_LIMIT },
      result: [
        { label: "Default Title", key: "101" },
        { label: "T-Shirt - Large", key: "102" },
      ],
    },
  ];

  test.each(listCases)(
    "$name returns { key, label } elements built from the records",
    async ({ run, params, reply, nodes, variables, result }) => {
      const { sent, scope } = replyOnce(reply(nodes));

      const output = await run({ shopifyConnection, ...params });

      expect(scope.isDone()).toBe(true);
      expect(sent.variables).toEqual(variables);
      expect(output).toEqual({ result });
    },
  );

  test.each(listCases)(
    "$name returns an empty result when there are no records",
    async ({ run, params, reply }) => {
      const { scope } = replyOnce(reply([]));

      const output = await run({ shopifyConnection, ...params });

      expect(scope.isDone()).toBe(true);
      expect(output).toEqual({ result: [] });
    },
  );

  test("Select Variant rejects a Product ID with search syntax without calling Shopify", async () => {
    await expect(
      invokeDataSource(selectVariants, { shopifyConnection, productId: '1 OR title:"x"' }),
    ).rejects.toThrow("Product ID must be a numeric ID or a Shopify GID");
  });

  test("Select Variant puts a numeric Product ID into the search query", async () => {
    const { sent } = replyOnce({ productVariants: page([]) });

    await invokeDataSource(selectVariants, { shopifyConnection, productId: " 108828309 " });

    expect(sent.variables).toEqual({ query: "product_id:108828309", first: MAX_LIMIT });
  });

  test("Select Product Image keeps a product GID as is", async () => {
    const { sent } = replyOnce({ product: { media: page([]) } });

    await invokeDataSource(selectProductImages, {
      shopifyConnection,
      productId: "gid://shopify/Product/108828309",
    });

    expect(sent.variables?.productId).toBe("gid://shopify/Product/108828309");
  });

  test("Select Variant passes a bare product ID to the search query unchanged", async () => {
    const { sent } = replyOnce({ productVariants: page([]) });

    await invokeDataSource(selectVariants, { shopifyConnection, productId: "108828309" });

    expect(sent.variables?.query).toBe("product_id:108828309");
  });

  test("Select Customer reads every page", async () => {
    const pages = nock(BASE)
      .post(PATH, (body: { variables?: Record<string, unknown> }) => !body.variables?.cursor)
      .reply(200, {
        data: {
          customers: {
            nodes: [{ id: "gid://shopify/Customer/1", email: "a@example.com" }],
            pageInfo: { hasNextPage: true, endCursor: "c1" },
          },
        },
      })
      .post(
        PATH,
        (body: { variables?: Record<string, unknown> }) => body.variables?.cursor === "c1",
      )
      .reply(200, {
        data: { customers: page([{ id: "gid://shopify/Customer/2", email: "b@example.com" }]) },
      });

    const output = await invokeDataSource(selectCustomers, { shopifyConnection });

    expect(pages.isDone()).toBe(true);
    expect(output).toEqual({
      result: [
        { label: "a@example.com - 1", key: "1" },
        { label: "b@example.com - 2", key: "2" },
      ],
    });
  });
});

describe("Select Fulfillment Service", () => {
  test("returns { key, label } elements keyed by the full service GID", async () => {
    const { scope } = replyOnce({
      shop: {
        fulfillmentServices: [
          { id: "gid://shopify/FulfillmentService/1", serviceName: "Manual" },
          { id: "gid://shopify/FulfillmentService/2", serviceName: "" },
        ],
      },
    });

    const output = await invokeDataSource(selectFulfillmentServices, { shopifyConnection });

    expect(scope.isDone()).toBe(true);
    expect(output).toEqual({
      result: [
        { label: "Manual", key: "gid://shopify/FulfillmentService/1" },
        { label: "gid://shopify/FulfillmentService/2", key: "gid://shopify/FulfillmentService/2" },
      ],
    });
  });

  test.each([
    ["an empty list", []],
    ["a null list", null],
  ])("returns an empty result for %s", async (_, fulfillmentServices) => {
    replyOnce({ shop: { fulfillmentServices } });

    const output = await invokeDataSource(selectFulfillmentServices, { shopifyConnection });

    expect(output).toEqual({ result: [] });
  });
});

describe("Order ID on the fulfillment data sources", () => {
  test.each([
    ["Select Fulfillment", selectFulfillmentsInputs],
    ["Select Fulfillment Order", selectFulfillmentOrdersInputs],
  ])("%s turns an order number into a GID and keeps a GID as it is", (_, inputs) => {
    expect(inputs.orderId.clean("450789469")).toBe("gid://shopify/Order/450789469");
    expect(inputs.orderId.clean("gid://shopify/Order/450789469")).toBe(
      "gid://shopify/Order/450789469",
    );
  });
});

describe("Select Fulfillment", () => {
  test("returns { key, label } elements for the order's fulfillments", async () => {
    const { sent, scope } = replyOnce({
      order: { fulfillments: [{ id: "gid://shopify/Fulfillment/7", name: "#1001-F1" }] },
    });

    const output = await invokeDataSource(selectFulfillments, {
      shopifyConnection,
      orderId: selectFulfillmentsInputs.orderId.clean("450789469"),
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      orderId: "gid://shopify/Order/450789469",
      first: MAX_FULFILLMENTS_PER_ORDER,
    });
    expect(output).toEqual({ result: [{ label: "#1001-F1 - 7", key: "7" }] });
  });

  test("returns an empty result when the order has no fulfillments", async () => {
    replyOnce({ order: { fulfillments: [] } });

    const output = await invokeDataSource(selectFulfillments, {
      shopifyConnection,
      orderId: selectFulfillmentsInputs.orderId.clean("450789469"),
    });

    expect(output).toEqual({ result: [] });
  });
});
