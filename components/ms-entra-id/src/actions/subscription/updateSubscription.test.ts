import { invoke } from "@prismatic-io/spectral/dist/testing";
import { updateSubscriptionExamplePayload } from "../../examplePayloads";
import {
  API_PATH,
  connection,
  graphError,
  mockGraph,
  resetNock,
} from "../../testHelpers";
import { updateSubscription } from "./updateSubscription";

const { id: SUBSCRIPTION_ID, expirationDateTime } =
  updateSubscriptionExamplePayload.data;

const params = {
  connection,
  subscriptionId: SUBSCRIPTION_ID,
  notificationUrl: undefined,
  expirationDateTime,
};

describe("updateSubscription", () => {
  afterEach(resetNock);

  test("happy path patches the subscription and leaves a blank Notification URL out", async () => {
    const scope = mockGraph()
      .patch(`${API_PATH}/subscriptions/${SUBSCRIPTION_ID}`, {
        expirationDateTime,
      })
      .reply(200, updateSubscriptionExamplePayload.data);
    const { result } = await invoke(updateSubscription, params);
    expect(result).toEqual(updateSubscriptionExamplePayload);
    expect(scope.isDone()).toBe(true);
  });

  test("error path surfaces the failure", async () => {
    mockGraph()
      .patch(`${API_PATH}/subscriptions/${SUBSCRIPTION_ID}`)
      .reply(400, graphError);
    await expect(invoke(updateSubscription, params)).rejects.toThrow();
  });

  test("omits every optional input from the body when left blank", async () => {
    const scope = mockGraph()
      .patch(`${API_PATH}/subscriptions/${SUBSCRIPTION_ID}`, {})
      .reply(200, updateSubscriptionExamplePayload.data);
    await invoke(updateSubscription, {
      ...params,
      expirationDateTime: undefined,
    });
    expect(scope.isDone()).toBe(true);
  });

  test("sends an ID holding a quote, a hash and a question mark without encoding it, so the path ends at the hash (current behavior)", async () => {
    const scope = mockGraph()
      .patch((path) => path === `${API_PATH}/subscriptions/O'Brien%20`)
      .reply(200, updateSubscriptionExamplePayload.data);
    await invoke(updateSubscription, {
      ...params,
      subscriptionId: "O'Brien #1?",
    });
    expect(scope.isDone()).toBe(true);
  });
});
