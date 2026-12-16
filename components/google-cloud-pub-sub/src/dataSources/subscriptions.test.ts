import { createConnection, invokeDataSource } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { googleConnection } from "../connections";
import { PUBSUB_BASE_URL } from "../constants";
import { listSubscriptionsExamplePayload } from "../examplePayloads";
import { subscriptions } from "./subscriptions";

const PATH = "/v1/projects/p/subscriptions";

const connection = createConnection(
  googleConnection,
  { clientId: "client-id", clientSecret: "client-secret" },
  { access_token: "test-token" },
);

const params = { connection, projectId: "p" };
const [orderProcessor, analyticsConsumer] =
  listSubscriptionsExamplePayload.data.subscriptions || [];
const { nextPageToken } = listSubscriptionsExamplePayload.data;

describe("subscriptions data source", () => {
  afterEach(() => nock.cleanAll());

  test("is labeled Fetch Subscriptions", () => {
    expect(subscriptions.display.label).toBe("Fetch Subscriptions");
  });

  test("returns sorted key/label elements with the topic in the label across every page", async () => {
    const scope = nock(PUBSUB_BASE_URL)
      .get(PATH)
      .query((query) => Object.keys(query).length === 0)
      .reply(200, { subscriptions: [orderProcessor], nextPageToken })
      .get(PATH)
      .query({ pageToken: nextPageToken })
      .reply(200, { subscriptions: [analyticsConsumer] });

    const { result } = await invokeDataSource(subscriptions, params);

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual([
      {
        label:
          "projects/my-gcp-project-123456/subscriptions/analytics-consumer / projects/my-gcp-project-123456/topics/user-activity",
        key: "projects/my-gcp-project-123456/subscriptions/analytics-consumer",
      },
      {
        label:
          "projects/my-gcp-project-123456/subscriptions/order-processor / projects/my-gcp-project-123456/topics/order-events",
        key: "projects/my-gcp-project-123456/subscriptions/order-processor",
      },
    ]);
  });

  test("returns an empty array when there are no subscriptions", async () => {
    nock(PUBSUB_BASE_URL).get(PATH).query(true).reply(200, {});

    const { result } = await invokeDataSource(subscriptions, params);

    expect(result).toEqual([]);
  });
});
