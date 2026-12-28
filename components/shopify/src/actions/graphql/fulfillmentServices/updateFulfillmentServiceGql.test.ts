import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { updateFulfillmentServiceGqlExamplePayload } from "../../../examplePayloads";
import { updateFulfillmentServiceInputs } from "../../../inputsGql";
import { updateFulfillmentServiceGql } from "./updateFulfillmentServiceGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const SERVICE_ID = "gid://shopify/FulfillmentService/1234567890?id=true";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const fulfillmentServiceUpdateReply = {
  data: { fulfillmentServiceUpdate: updateFulfillmentServiceGqlExamplePayload.data },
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

describe("Update Fulfillment Service", () => {
  test("sends every field and returns the fulfillmentServiceUpdate payload", async () => {
    const { sent, scope } = captureVariables(fulfillmentServiceUpdateReply);

    const { result } = await invoke(updateFulfillmentServiceGql, {
      shopifyConnection,
      fulfillmentServiceId: SERVICE_ID,
      fulfillmentServiceName: "RenamedFulfillmentService",
      callbackUrl: "https://example.com/callback",
      inventoryManagement: true,
      trackingSupport: false,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({
      id: SERVICE_ID,
      name: "RenamedFulfillmentService",
      callbackUrl: "https://example.com/callback",
      inventoryManagement: true,
      trackingSupport: false,
    });
    expect(result.data).toEqual(updateFulfillmentServiceGqlExamplePayload.data);
  });

  test("sends only the service ID when every optional field is left blank", async () => {
    const { sent, scope } = captureVariables(fulfillmentServiceUpdateReply);
    const inputs = updateFulfillmentServiceInputs;

    await invoke(updateFulfillmentServiceGql, {
      shopifyConnection,
      fulfillmentServiceId: SERVICE_ID,
      fulfillmentServiceName: inputs.fulfillmentServiceName.clean(""),
      callbackUrl: inputs.callbackUrl.clean(""),
      inventoryManagement: inputs.inventoryManagement.clean(undefined),
      trackingSupport: inputs.trackingSupport.clean(undefined),
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: SERVICE_ID });
  });

  test("fails with the message of each user error", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, {
        data: {
          fulfillmentServiceUpdate: {
            fulfillmentService: null,
            userErrors: [{ field: ["id"], message: "Fulfillment service does not exist" }],
          },
        },
      });

    await expect(
      invoke(updateFulfillmentServiceGql, {
        shopifyConnection,
        fulfillmentServiceId: SERVICE_ID,
        fulfillmentServiceName: undefined,
        callbackUrl: undefined,
        inventoryManagement: undefined,
        trackingSupport: undefined,
      }),
    ).rejects.toThrow("Fulfillment service does not exist");
    expect(scope.isDone()).toBe(true);
  });
});
