import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { createShipmentMethodExamplePayload } from "../../examplePayloads";
import { updateShipmentMethod } from "./updateShipmentMethod";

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

describe("updateShipmentMethod request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("patches code and displayName with If-Match * when every optional input is filled", async () => {
    const scope = nock(HOST)
      .patch(SHIPMENT_METHOD_PATH, { code: fixture.code, displayName: fixture.displayName })
      .matchHeader("If-Match", "*")
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, fixture);

    const { result } = await invoke(updateShipmentMethod, {
      connection,
      companyId: COMPANY_ID,
      shipmentMethodId: SHIPMENT_METHOD_ID,
      shipmentMethodName: fixture.displayName,
      shipmentCode: fixture.code,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("patches an empty body with If-Match * when every optional input is omitted", async () => {
    const scope = nock(HOST)
      .patch(SHIPMENT_METHOD_PATH, {})
      .matchHeader("If-Match", "*")
      .reply(200, fixture);

    const { result } = await invoke(updateShipmentMethod, {
      connection,
      companyId: COMPANY_ID,
      shipmentMethodId: SHIPMENT_METHOD_ID,
      shipmentMethodName: undefined,
      shipmentCode: undefined,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 400", async () => {
    const scope = nock(HOST)
      .patch(SHIPMENT_METHOD_PATH)
      .reply(400, { error: { code: "BadRequest", message: "Invalid shipment method" } });

    await expect(
      invoke(updateShipmentMethod, {
        connection,
        companyId: COMPANY_ID,
        shipmentMethodId: SHIPMENT_METHOD_ID,
        shipmentMethodName: undefined,
        shipmentCode: undefined,
      }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
