import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { createShipmentMethodExamplePayload } from "../../examplePayloads";
import { getShipmentMethod } from "./getShipmentMethod";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const SHIPMENT_METHOD_ID = createShipmentMethodExamplePayload.data.id;
const SHIPMENT_METHOD_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/shipmentMethods(${SHIPMENT_METHOD_ID})`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = createShipmentMethodExamplePayload.data;

describe("getShipmentMethod request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("gets the shipment method by ID and returns the response body as data", async () => {
    const scope = nock(HOST)
      .get(SHIPMENT_METHOD_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, fixture);

    const { result } = await invoke(getShipmentMethod, {
      connection,
      companyId: COMPANY_ID,
      shipmentMethodId: SHIPMENT_METHOD_ID,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 404", async () => {
    const scope = nock(HOST)
      .get(SHIPMENT_METHOD_PATH)
      .reply(404, { error: { code: "BadRequest_NotFound", message: "Shipment method not found" } });

    await expect(
      invoke(getShipmentMethod, {
        connection,
        companyId: COMPANY_ID,
        shipmentMethodId: SHIPMENT_METHOD_ID,
      }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
