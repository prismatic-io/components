import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { adminApiAccessToken } from "../../../connections";
import { listInventoryLevelsGqlExamplePayload } from "../../../examplePayloads";
import { listInventoryLevelsInputs } from "../../../inputsGql";
import { listInventoryLevelsGql } from "./listInventoryLevelsGql";

const BASE = "https://test-store.myshopify.com";
const PATH = /\/admin\/api\/[^/]+\/graphql\.json$/;
const LOCATION_ID = "gid://shopify/Location/346779380";

const shopifyConnection = createConnection(adminApiAccessToken, {
  host: "test-store.myshopify.com",
  adminApiAccessToken: "shpat_test",
});

const { data: sample } = listInventoryLevelsGqlExamplePayload;

const inventoryLevelsReply = {
  data: {
    location: { inventoryLevels: { nodes: sample.inventoryLevels, pageInfo: sample.pageInfo } },
  },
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

describe("List Inventory Levels at Location", () => {
  test("sends the location, page size and cursor and returns the levels with pageInfo", async () => {
    const { sent, scope } = captureVariables(inventoryLevelsReply);

    const { result } = await invoke(listInventoryLevelsGql, {
      shopifyConnection,
      locationId: LOCATION_ID,
      getAlldata: false,
      pagination: { limit: 10, endCursor: "cursor-1" },
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: LOCATION_ID, first: 10, cursor: "cursor-1" });
    expect(result.data).toEqual(sample);
  });

  test("sends the location and the default page size when every optional input is left blank", async () => {
    const { sent, scope } = captureVariables(inventoryLevelsReply);

    await invoke(listInventoryLevelsGql, {
      shopifyConnection,
      locationId: LOCATION_ID,
      getAlldata: listInventoryLevelsInputs.getAlldata.clean(undefined),
      pagination: undefined,
    });

    expect(scope.isDone()).toBe(true);
    expect(sent.variables).toEqual({ id: LOCATION_ID, first: 50 });
  });

  test("fails when the location does not exist", async () => {
    const scope = nock(BASE)
      .post(PATH)
      .reply(200, { data: { location: null } });

    await expect(
      invoke(listInventoryLevelsGql, {
        shopifyConnection,
        locationId: LOCATION_ID,
        getAlldata: false,
        pagination: undefined,
      }),
    ).rejects.toThrow("Attribute location not found in data.");
    expect(scope.isDone()).toBe(true);
  });
});
