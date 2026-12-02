import { createConnection, invokeDataSource } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "vitest";
import { businessCentralConnection } from "../connections";
import { listSubscriptionsExamplePayload } from "../examplePayloads";
import { selectSubscription } from "./selectSubscription";

const HOST = "https://api.businesscentral.dynamics.com";
const ENVIRONMENT_PATH = "/v2.0/test-tenant/Production";
const ACCESS_TOKEN = "test-access-token";
const LIST_PATH = `${ENVIRONMENT_PATH}/api/v2.0/subscriptions`;

const connection = createConnection(
  businessCentralConnection,
  { webApiUrl: `${HOST}${ENVIRONMENT_PATH}` },
  { access_token: ACCESS_TOKEN },
);

const customersSubscription = listSubscriptionsExamplePayload.data.value[0];
const vendorsSubscription = listSubscriptionsExamplePayload.data.value[1];

describe("selectSubscription", () => {
  beforeAll(() => nock.disableNetConnect());
  afterEach(() => nock.cleanAll());
  afterAll(() => nock.enableNetConnect());

  test("requests /subscriptions and returns them keyed by subscriptionId, labeled by resource, sorted by label", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .matchHeader("Authorization", `Bearer ${ACCESS_TOKEN}`)
      .reply(200, {
        value: [vendorsSubscription, customersSubscription],
      });

    const { result } = await invokeDataSource(selectSubscription, { connection });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      {
        key: "ba1cba0177854a6091865452e017742b",
        label: "api/v2.0/companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/customers",
      },
      {
        key: "6f2d9a4c1b8e4f37a5c0d2e9b7a41c63",
        label: "api/v2.0/companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/vendors",
      },
    ]);
  });

  test("returns an empty result for an empty reply", async () => {
    const scope = nock(HOST).get(LIST_PATH).reply(200, { value: [] });

    const { result } = await invokeDataSource(selectSubscription, { connection });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([]);
  });

  test("rejects when Business Central answers 401", async () => {
    const scope = nock(HOST)
      .get(LIST_PATH)
      .reply(401, {
        error: { code: "Unauthorized", message: "The credentials provided are incorrect" },
      });

    await expect(invokeDataSource(selectSubscription, { connection })).rejects.toThrow();
    expect(scope.isDone()).toBe(true);
  });
});
