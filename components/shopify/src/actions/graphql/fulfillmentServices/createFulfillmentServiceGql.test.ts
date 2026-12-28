import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { createFulfillmentServiceGqlExamplePayload } from "../../../examplePayloads";
import { createFulfillmentServiceInputs } from "../../../inputsGql";
import { createFulfillmentServiceGql } from "./createFulfillmentServiceGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const fulfillmentServiceCreateReply = {
  data: { fulfillmentServiceCreate: createFulfillmentServiceGqlExamplePayload.data },
};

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

describe("Create Fulfillment Service", () => {
  test("sends every field and returns the fulfillmentServiceCreate payload", async () => {
    const { sent, scope } = captureVariables(fulfillmentServiceCreateReply);

    const { result } = await invoke(createFulfillmentServiceGql, {
      shopifyConnection,
      fulfillmentServiceName: "ExampleFulfillmentService",
      callbackUrl: "https://example.com/",
      inventoryManagement: true,
      trackingSupport: true,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      name: "ExampleFulfillmentService",
      callbackUrl: "https://example.com/",
      inventoryManagement: true,
      trackingSupport: true,
    });
    expect(result.data).toEqual(createFulfillmentServiceGqlExamplePayload.data);
  });

  test("sends false for the optional booleans when they are left blank", async () => {
    const { sent, scope } = captureVariables(fulfillmentServiceCreateReply);

    await invoke(createFulfillmentServiceGql, {
      shopifyConnection,
      fulfillmentServiceName: "ExampleFulfillmentService",
      callbackUrl: "https://example.com/",
      inventoryManagement: createFulfillmentServiceInputs.inventoryManagement.clean(undefined),
      trackingSupport: createFulfillmentServiceInputs.trackingSupport.clean(undefined),
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      name: "ExampleFulfillmentService",
      callbackUrl: "https://example.com/",
      inventoryManagement: false,
      trackingSupport: false,
    });
  });

  test("fails with the message of each user error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          fulfillmentServiceCreate: {
            fulfillmentService: null,
            userErrors: [{ field: ["name"], message: "Name has already been taken" }],
          },
        },
      });

    await expect(
      invoke(createFulfillmentServiceGql, {
        shopifyConnection,
        fulfillmentServiceName: "ExampleFulfillmentService",
        callbackUrl: "https://example.com/",
        inventoryManagement: false,
        trackingSupport: false,
      }),
    ).rejects.toThrow("Name has already been taken");
    expect(scope.isDone()).toBe(true);
  });
});
