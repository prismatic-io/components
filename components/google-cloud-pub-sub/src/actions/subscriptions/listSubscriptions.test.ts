import { createConnection, invoke } from "@prismatic-io/spectral/dist/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import { googleConnection } from "../../connections";
import { PUBSUB_BASE_URL } from "../../constants";
import { listSubscriptionsExamplePayload } from "../../examplePayloads";
import { listSubscriptions } from "./listSubscriptions";

const PATH = "/v1/projects/p/subscriptions";

const connectionInput = createConnection(
  googleConnection,
  { clientId: "client-id", clientSecret: "client-secret" },
  { access_token: "test-token" },
);

const [firstSubscription, secondSubscription] =
  listSubscriptionsExamplePayload.data.subscriptions || [];
const { nextPageToken } = listSubscriptionsExamplePayload.data;

describe("listSubscriptions", () => {
  afterEach(() => nock.cleanAll());

  test("sends a real pageToken and pageSize and returns one page", async () => {
    const scope = nock(PUBSUB_BASE_URL)
      .get(PATH)
      .query({ pageToken: "abc", pageSize: "2" })
      .reply(200, listSubscriptionsExamplePayload.data);

    const { result } = await invoke(listSubscriptions, {
      connectionInput,
      projectId: "p",
      fetchAll: false,
      pagination: { pageToken: "abc", pageSize: 2 },
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({ data: listSubscriptionsExamplePayload.data });
  });

  test("omits a blank pageToken and a zero pageSize and walks every page", async () => {
    const scope = nock(PUBSUB_BASE_URL)
      .get(PATH)
      .query((query) => Object.keys(query).length === 0)
      .reply(200, { subscriptions: [firstSubscription], nextPageToken })
      .get(PATH)
      .query({ pageToken: nextPageToken })
      .reply(200, { subscriptions: [secondSubscription] });

    const { result } = await invoke(listSubscriptions, {
      connectionInput,
      projectId: "p",
      fetchAll: true,
      pagination: { pageToken: "", pageSize: 0 },
    });

    expect(scope.isDone()).toBe(true);
    expect(result).toEqual({
      data: { subscriptions: [firstSubscription, secondSubscription], nextPageToken: undefined },
    });
  });

  test("surfaces a 4xx error", async () => {
    nock(PUBSUB_BASE_URL)
      .get(PATH)
      .query(true)
      .reply(403, { error: { code: 403, message: "Permission denied" } });

    await expect(
      invoke(listSubscriptions, {
        connectionInput,
        projectId: "p",
        fetchAll: false,
        pagination: { pageToken: "", pageSize: 0 },
      }),
    ).rejects.toThrow("Permission denied");
  });
});
