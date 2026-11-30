import { createHarness } from "@prismatic-io/spectral/testing";
import nock from "nock";
import component from "..";
import {
  getCartExamplePayload,
  getCartLineItemExamplePayload,
  getCustomerInfoExamplePayload,
  getListExamplePayload,
  getMemberExamplePayload,
  getOrderInfoExamplePayload,
  getOrderLineItemExamplePayload,
  getProductInfoExamplePayload,
  getStoreExamplePayload,
  listStoresExamplePayload,
  pingExamplePayload,
} from "../examplePayloads";
import { API_HOST, apiKeyConnection } from "../testHelpers";

const harness = createHarness(component);

const cases = [
  { key: "ping", path: "/ping", params: {}, payload: pingExamplePayload },
  {
    key: "getList",
    path: "/lists/list1",
    params: { listId: "list1" },
    payload: getListExamplePayload,
  },
  {
    key: "getMember",
    path: "/lists/list1/members/hash1",
    params: { listId: "list1", subscriberHash: "hash1" },
    payload: getMemberExamplePayload,
  },
  {
    key: "getStore",
    path: "/ecommerce/stores/store1",
    params: { storeId: "store1" },
    payload: getStoreExamplePayload,
  },
  {
    key: "listStores",
    path: "/ecommerce/stores",
    params: {},
    payload: listStoresExamplePayload,
  },
  {
    key: "getCustomerInfo",
    path: "/ecommerce/stores/store1/customers/customer1",
    params: { storeId: "store1", customerId: "customer1" },
    payload: getCustomerInfoExamplePayload,
  },
  {
    key: "getProductInfo",
    path: "/ecommerce/stores/store1/products/product1",
    params: { storeId: "store1", productId: "product1" },
    payload: getProductInfoExamplePayload,
  },
  {
    key: "getOrderInfo",
    path: "/ecommerce/stores/store1/orders/order1",
    params: { storeId: "store1", orderId: "order1" },
    payload: getOrderInfoExamplePayload,
  },
  {
    key: "getOrderLineItem",
    path: "/ecommerce/stores/store1/orders/order1/lines/line1",
    params: { storeId: "store1", orderId: "order1", lineId: "line1" },
    payload: getOrderLineItemExamplePayload,
  },
  {
    key: "getCart",
    path: "/ecommerce/stores/store1/carts/cart1",
    params: { storeId: "store1", cartId: "cart1" },
    payload: getCartExamplePayload,
  },
  {
    key: "getCartLineItem",
    path: "/ecommerce/stores/store1/carts/cart1/lines/line1",
    params: { storeId: "store1", cartId: "cart1", lineId: "line1" },
    payload: getCartLineItemExamplePayload,
  },
];

describe("schematized read actions", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test.each(cases)("$key returns the response body", async ({
    key,
    path,
    params,
    payload,
  }) => {
    const scope = nock(API_HOST).get(`/3.0${path}`).reply(200, payload.data);

    const result = await harness.action(key, {
      connection: apiKeyConnection,
      ...params,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual(payload);
  });
});
