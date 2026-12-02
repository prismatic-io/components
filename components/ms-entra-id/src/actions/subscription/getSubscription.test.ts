import { invoke } from "@prismatic-io/spectral/dist/testing";
import { getSubscriptionExamplePayload } from "../../examplePayloads";
import {
  API_PATH,
  connection,
  graphError,
  mockGraph,
  resetNock,
} from "../../testHelpers";
import { getSubscription } from "./getSubscription";

const SUBSCRIPTION_ID = getSubscriptionExamplePayload.data.id;

describe("getSubscription", () => {
  afterEach(resetNock);

  test("happy path returns the subscription", async () => {
    mockGraph()
      .get(`${API_PATH}/subscriptions/${SUBSCRIPTION_ID}`)
      .reply(200, getSubscriptionExamplePayload.data);
    const { result } = await invoke(getSubscription, {
      connection,
      subscriptionId: SUBSCRIPTION_ID,
    });
    expect(result).toEqual(getSubscriptionExamplePayload);
  });

  test("error path surfaces the failure", async () => {
    mockGraph()
      .get(`${API_PATH}/subscriptions/${SUBSCRIPTION_ID}`)
      .reply(404, graphError);
    await expect(
      invoke(getSubscription, { connection, subscriptionId: SUBSCRIPTION_ID }),
    ).rejects.toThrow();
  });

  test("sends an ID holding a quote, a hash and a question mark without encoding it, so the path ends at the hash (current behavior)", async () => {
    const scope = mockGraph()
      .get((path) => path === `${API_PATH}/subscriptions/O'Brien%20`)
      .reply(200, getSubscriptionExamplePayload.data);
    await invoke(getSubscription, {
      connection,
      subscriptionId: "O'Brien #1?",
    });
    expect(scope.isDone()).toBe(true);
  });
});
