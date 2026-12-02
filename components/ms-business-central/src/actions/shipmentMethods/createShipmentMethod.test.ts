import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../../connections";
import { createShipmentMethodExamplePayload } from "../../examplePayloads";
import { createShipmentMethod } from "./createShipmentMethod";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const COMPANY_ID = "f1678e37-e50b-ef11-9f8e-6045bdc8c192";
const SHIPMENT_METHODS_PATH = `${ENVIRONMENT_PATH}/api/v2.0/companies(${COMPANY_ID})/shipmentMethods`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const fixture = createShipmentMethodExamplePayload.data;

describe("createShipmentMethod request construction", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("posts code and displayName and returns the created shipment method", async () => {
    const scope = nock(HOST)
      .post(SHIPMENT_METHODS_PATH, { code: fixture.code, displayName: fixture.displayName })
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(201, fixture);

    const { result } = await invoke(createShipmentMethod, {
      connection,
      companyId: COMPANY_ID,
      shipmentMethodName: fixture.displayName,
      shipmentCode: fixture.code,
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: fixture });
  });

  test("rejects when Business Central answers 400", async () => {
    const scope = nock(HOST)
      .post(SHIPMENT_METHODS_PATH)
      .reply(400, { error: { code: "BadRequest", message: "Code already exists" } });

    await expect(
      invoke(createShipmentMethod, {
        connection,
        companyId: COMPANY_ID,
        shipmentMethodName: fixture.displayName,
        shipmentCode: fixture.code,
      }),
    ).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
