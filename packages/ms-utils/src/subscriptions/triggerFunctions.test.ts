import {
  GRAPH_SUBSCRIPTION_MAX_MINUTES,
  MAX_SUBSCRIPTION_EXPIRATION_MINUTES,
} from "./constants";
import {
  createMsWebhookPerformFN,
  deleteSubscriptionTrigger,
  replaceSubscriptionOnDeploy,
} from "./triggerFunctions";

const NOW = new Date("2026-11-24T12:00:00.000Z");
const MS_PER_MINUTE = 60 * 1000;
const DIRECTORY_RENEWAL_MINUTES = 41750;
const FLOW_KEY = "SW5zdGFuY2VGbG93";
const WEBHOOK_URL = `https://hooks.example.com/trigger/${FLOW_KEY}`;
const OTHER_URL = "https://hooks.example.com/trigger/T3RoZXJGbG93";
const UNDELETED_KEY = `${FLOW_KEY}:undeleted`;

const httpError = (status: number) =>
  Object.assign(new Error(`Request failed with status code ${status}`), {
    response: { status },
  });

const subscription = (
  id: string,
  notificationUrl: string,
  resource = "users",
) => ({
  id,
  resource,
  changeType: "updated",
  notificationUrl,
  expirationDateTime: "2026-12-01T00:00:00.000Z",
});

const createMockClient = (listed: ReturnType<typeof subscription>[]) => ({
  get: jest.fn().mockResolvedValue({ data: { value: listed } }),
  post: jest
    .fn()
    .mockImplementation((_url: string, body: { resource: string }) =>
      Promise.resolve({
        data: subscription("new-sub", WEBHOOK_URL, body.resource),
      }),
    ),
  patch: jest.fn(),
  delete: jest.fn().mockResolvedValue({ data: undefined }),
});

const createContext = (crossFlowState: Record<string, unknown> = {}) => ({
  crossFlowState,
  debug: { enabled: false },
  flow: { id: "flow-id", name: "Flow" },
  logger: { info: jest.fn(), warn: jest.fn() },
  webhookUrls: { Flow: WEBHOOK_URL },
});

const deletedIds = (client: ReturnType<typeof createMockClient>) =>
  client.delete.mock.calls.map(([url]) => url).sort();

describe("replaceSubscriptionOnDeploy", () => {
  it("creates one subscription and stores its ID when nothing exists yet", async () => {
    const client = createMockClient([]);
    const context = createContext();

    const result = await replaceSubscriptionOnDeploy(
      client as never,
      {
        resource: "users",
        changeType: "updated",
        expirationDateTime: "2026-12-01T00:00:00.000Z",
      },
      context as never,
    );

    expect(client.post).toHaveBeenCalledTimes(1);
    expect(client.post).toHaveBeenCalledWith(
      "/subscriptions",
      expect.objectContaining({
        resource: "users",
        changeType: "updated",
        notificationUrl: WEBHOOK_URL,
        expirationDateTime: "2026-12-01T00:00:00.000Z",
      }),
    );
    expect(client.delete).not.toHaveBeenCalled();
    expect(result.subscription.id).toBe("new-sub");
    expect(result.crossFlowState).toEqual({
      [FLOW_KEY]: "new-sub",
      [UNDELETED_KEY]: "",
    });
  });

  it("creates from the current inputs and deletes a visible subscription on the same URL", async () => {
    const client = createMockClient([
      subscription("old-sub", WEBHOOK_URL, "groups"),
      subscription("other-flow-sub", OTHER_URL),
    ]);
    const context = createContext();

    await replaceSubscriptionOnDeploy(
      client as never,
      {
        resource: "users",
        changeType: "deleted",
        expirationDateTime: "2026-12-01T00:00:00.000Z",
      },
      context as never,
    );

    expect(client.post).toHaveBeenCalledWith(
      "/subscriptions",
      expect.objectContaining({ resource: "users", changeType: "deleted" }),
    );
    expect(deletedIds(client)).toEqual(["/subscriptions/old-sub"]);
  });

  it("sends the caller's custom body fields with the new subscription", async () => {
    const client = createMockClient([]);
    const context = createContext();

    await replaceSubscriptionOnDeploy(
      client as never,
      {
        resource: "drives/drive-id/root",
        changeType: "updated",
        expirationDateTime: "2026-12-01T00:00:00.000Z",
        customBody: { lifecycleNotificationUrl: WEBHOOK_URL },
      },
      context as never,
    );

    expect(client.post).toHaveBeenCalledWith(
      "/subscriptions",
      expect.objectContaining({
        resource: "drives/drive-id/root",
        lifecycleNotificationUrl: WEBHOOK_URL,
      }),
    );
  });

  it("deletes the stored subscription by ID when the current token cannot list it", async () => {
    const client = createMockClient([]);
    const context = createContext({ [FLOW_KEY]: "app-only-sub" });

    await replaceSubscriptionOnDeploy(
      client as never,
      {
        resource: "users",
        changeType: "updated",
        expirationDateTime: "2026-12-01T00:00:00.000Z",
      },
      context as never,
    );

    expect(deletedIds(client)).toEqual(["/subscriptions/app-only-sub"]);
  });

  it("deletes a stored subscription that is also listed only once", async () => {
    const client = createMockClient([subscription("old-sub", WEBHOOK_URL)]);
    const context = createContext({ [FLOW_KEY]: "old-sub" });

    await replaceSubscriptionOnDeploy(
      client as never,
      {
        resource: "users",
        changeType: "updated",
        expirationDateTime: "2026-12-01T00:00:00.000Z",
      },
      context as never,
    );

    expect(deletedIds(client)).toEqual(["/subscriptions/old-sub"]);
  });

  it("creates before it deletes", async () => {
    const order: string[] = [];
    const client = createMockClient([subscription("old-sub", WEBHOOK_URL)]);
    client.post.mockImplementation(() => {
      order.push("post");
      return Promise.resolve({ data: subscription("new-sub", WEBHOOK_URL) });
    });
    client.delete.mockImplementation(() => {
      order.push("delete");
      return Promise.resolve({ data: undefined });
    });

    await replaceSubscriptionOnDeploy(
      client as never,
      {
        resource: "users",
        changeType: "updated",
        expirationDateTime: "2026-12-01T00:00:00.000Z",
      },
      createContext() as never,
    );

    expect(order).toEqual(["post", "delete"]);
  });

  it("treats a previous subscription that is already gone (404) as deleted", async () => {
    const client = createMockClient([]);
    client.delete.mockRejectedValue(httpError(404));
    const context = createContext({ [FLOW_KEY]: "expired-sub" });

    const result = await replaceSubscriptionOnDeploy(
      client as never,
      {
        resource: "users",
        changeType: "updated",
        expirationDateTime: "2026-12-01T00:00:00.000Z",
      },
      context as never,
    );

    expect(result.crossFlowState).toEqual({
      [FLOW_KEY]: "new-sub",
      [UNDELETED_KEY]: "",
    });
    expect(context.logger.warn).not.toHaveBeenCalled();
  });

  it("keeps a previous subscription it could not delete for the next deploy, and still resolves", async () => {
    const client = createMockClient([]);
    client.delete.mockRejectedValue(httpError(403));
    const context = createContext({ [FLOW_KEY]: "other-user-sub" });

    const result = await replaceSubscriptionOnDeploy(
      client as never,
      {
        resource: "users",
        changeType: "updated",
        expirationDateTime: "2026-12-01T00:00:00.000Z",
      },
      context as never,
    );

    expect(result.crossFlowState).toEqual({
      [FLOW_KEY]: "new-sub",
      [UNDELETED_KEY]: "other-user-sub",
    });
    expect(context.logger.warn).toHaveBeenCalledWith(
      expect.stringContaining("other-user-sub"),
    );
  });

  it("retries the subscriptions an earlier deploy could not delete", async () => {
    const client = createMockClient([]);
    const context = createContext({
      [FLOW_KEY]: "last-sub",
      [UNDELETED_KEY]: "stuck-a,stuck-b",
    });

    const result = await replaceSubscriptionOnDeploy(
      client as never,
      {
        resource: "users",
        changeType: "updated",
        expirationDateTime: "2026-12-01T00:00:00.000Z",
      },
      context as never,
    );

    expect(deletedIds(client)).toEqual([
      "/subscriptions/last-sub",
      "/subscriptions/stuck-a",
      "/subscriptions/stuck-b",
    ]);
    expect(result.crossFlowState[UNDELETED_KEY]).toBe("");
  });
});

describe("deleteSubscriptionTrigger", () => {
  it("deletes the stored subscription by ID when the current token cannot list it", async () => {
    const client = createMockClient([subscription("visible-sub", WEBHOOK_URL)]);
    const context = createContext({ [FLOW_KEY]: "app-only-sub" });

    await deleteSubscriptionTrigger(client as never, context as never);

    expect(deletedIds(client)).toEqual([
      "/subscriptions/app-only-sub",
      "/subscriptions/visible-sub",
    ]);
  });

  it("deletes a stored subscription that is also listed only once", async () => {
    const client = createMockClient([subscription("visible-sub", WEBHOOK_URL)]);
    const context = createContext({ [FLOW_KEY]: "visible-sub" });

    await deleteSubscriptionTrigger(client as never, context as never);

    expect(deletedIds(client)).toEqual(["/subscriptions/visible-sub"]);
  });

  it("resolves when the stored subscription is already gone (404)", async () => {
    const client = createMockClient([]);
    client.delete.mockRejectedValue(httpError(404));
    const context = createContext({ [FLOW_KEY]: "expired-sub" });

    await expect(
      deleteSubscriptionTrigger(client as never, context as never),
    ).resolves.toBeUndefined();
    expect(context.logger.warn).not.toHaveBeenCalled();
  });

  it("logs and resolves when a stored subscription cannot be deleted", async () => {
    const client = createMockClient([]);
    client.delete.mockRejectedValue(httpError(403));
    const context = createContext({ [FLOW_KEY]: "other-user-sub" });

    await expect(
      deleteSubscriptionTrigger(client as never, context as never),
    ).resolves.toBeUndefined();
    expect(context.logger.warn).toHaveBeenCalledWith(
      expect.stringContaining("other-user-sub"),
    );
  });

  it("deletes the subscriptions an earlier deploy could not delete", async () => {
    const client = createMockClient([]);
    const context = createContext({
      [FLOW_KEY]: "last-sub",
      [UNDELETED_KEY]: "stuck-a",
    });

    await deleteSubscriptionTrigger(client as never, context as never);

    expect(deletedIds(client)).toEqual([
      "/subscriptions/last-sub",
      "/subscriptions/stuck-a",
    ]);
  });

  it("still deletes the stored subscription when a listed one fails, then throws", async () => {
    const client = createMockClient([subscription("visible-sub", WEBHOOK_URL)]);
    client.delete.mockImplementation((url: string) =>
      url.endsWith("visible-sub")
        ? Promise.reject(httpError(500))
        : Promise.resolve({ data: undefined }),
    );
    const context = createContext({ [FLOW_KEY]: "app-only-sub" });

    await expect(
      deleteSubscriptionTrigger(client as never, context as never),
    ).rejects.toThrow("visible-sub");
    expect(deletedIds(client)).toEqual([
      "/subscriptions/app-only-sub",
      "/subscriptions/visible-sub",
    ]);
  });
});

describe("createMsWebhookPerformFN on a scheduled run", () => {
  const params = { connection: { key: "oauth" }, changeType: "updated" };

  const minutesFromNow = (minutes: number): string =>
    new Date(NOW.getTime() + minutes * MS_PER_MINUTE).toISOString();

  const scheduledPayload = () => ({
    headers: { "prismatic-invoke-type": "Scheduled" },
    queryParameters: {},
    body: { data: undefined },
  });

  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(NOW);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("renews the stored subscription up to the renewal ceiling it is given", async () => {
    const client = createMockClient([]);
    client.patch.mockResolvedValue({
      data: subscription("sub-1", WEBHOOK_URL),
    });
    const perform = createMsWebhookPerformFN({
      createClient: () => client as never,
      renewalExpirationMinutes: DIRECTORY_RENEWAL_MINUTES,
      maxRenewalMinutes: GRAPH_SUBSCRIPTION_MAX_MINUTES.DIRECTORY,
    });

    const result = await perform(
      createContext({ [FLOW_KEY]: "sub-1" }) as never,
      scheduledPayload(),
      params,
    );

    expect(client.patch).toHaveBeenCalledTimes(1);
    expect(client.patch).toHaveBeenCalledWith("/subscriptions/sub-1", {
      expirationDateTime: minutesFromNow(DIRECTORY_RENEWAL_MINUTES),
    });
    expect(result.branch).toBe("Scheduled Renewal");
  });

  it("keeps the conservative cap when no renewal ceiling is given", async () => {
    const client = createMockClient([]);
    client.patch.mockResolvedValue({
      data: subscription("sub-1", WEBHOOK_URL),
    });
    const perform = createMsWebhookPerformFN({
      createClient: () => client as never,
      renewalExpirationMinutes: DIRECTORY_RENEWAL_MINUTES,
    });

    await perform(
      createContext({ [FLOW_KEY]: "sub-1" }) as never,
      scheduledPayload(),
      params,
    );

    expect(client.patch).toHaveBeenCalledWith("/subscriptions/sub-1", {
      expirationDateTime: minutesFromNow(MAX_SUBSCRIPTION_EXPIRATION_MINUTES),
    });
  });

  it("creates a subscription and stores its ID when none is left to renew", async () => {
    const client = createMockClient([]);
    client.patch.mockRejectedValue(httpError(404));
    const recreateSubscription = jest
      .fn()
      .mockResolvedValue(subscription("recreated", WEBHOOK_URL));
    const context = createContext({ [FLOW_KEY]: "lapsed" });
    const perform = createMsWebhookPerformFN({
      createClient: () => client as never,
      renewalExpirationMinutes: DIRECTORY_RENEWAL_MINUTES,
      maxRenewalMinutes: GRAPH_SUBSCRIPTION_MAX_MINUTES.DIRECTORY,
      recreateSubscription,
    });

    const result = await perform(context as never, scheduledPayload(), params);

    expect(recreateSubscription).toHaveBeenCalledTimes(1);
    expect(recreateSubscription).toHaveBeenCalledWith(
      client,
      context,
      params,
      minutesFromNow(DIRECTORY_RENEWAL_MINUTES),
    );
    expect(result.branch).toBe("Scheduled Renewal");
    expect(result.crossFlowState).toEqual({
      [FLOW_KEY]: "recreated",
      [UNDELETED_KEY]: "lapsed",
    });
  });

  it("keeps every earlier subscription ID for the delete handler when it creates a new one", async () => {
    const client = createMockClient([]);
    client.patch.mockRejectedValue(httpError(403));
    const recreateSubscription = jest
      .fn()
      .mockResolvedValue(subscription("recreated", WEBHOOK_URL));
    const perform = createMsWebhookPerformFN({
      createClient: () => client as never,
      renewalExpirationMinutes: DIRECTORY_RENEWAL_MINUTES,
      maxRenewalMinutes: GRAPH_SUBSCRIPTION_MAX_MINUTES.DIRECTORY,
      recreateSubscription,
    });

    const result = await perform(
      createContext({
        [FLOW_KEY]: "other-principal-sub",
        [UNDELETED_KEY]: "older-sub",
      }) as never,
      scheduledPayload(),
      params,
    );

    expect(result.crossFlowState).toEqual({
      [FLOW_KEY]: "recreated",
      [UNDELETED_KEY]: "other-principal-sub,older-sub",
    });
  });

  it("stores no earlier ID when the flow had none", async () => {
    const client = createMockClient([]);
    const recreateSubscription = jest
      .fn()
      .mockResolvedValue(subscription("recreated", WEBHOOK_URL));
    const perform = createMsWebhookPerformFN({
      createClient: () => client as never,
      renewalExpirationMinutes: DIRECTORY_RENEWAL_MINUTES,
      maxRenewalMinutes: GRAPH_SUBSCRIPTION_MAX_MINUTES.DIRECTORY,
      recreateSubscription,
    });

    const result = await perform(
      createContext() as never,
      scheduledPayload(),
      params,
    );

    expect(client.patch).not.toHaveBeenCalled();
    expect(result.crossFlowState).toEqual({
      [FLOW_KEY]: "recreated",
      [UNDELETED_KEY]: "",
    });
  });

  it("does not create a subscription when one was renewed", async () => {
    const client = createMockClient([]);
    client.patch.mockResolvedValue({
      data: subscription("sub-1", WEBHOOK_URL),
    });
    const recreateSubscription = jest.fn();
    const perform = createMsWebhookPerformFN({
      createClient: () => client as never,
      renewalExpirationMinutes: DIRECTORY_RENEWAL_MINUTES,
      maxRenewalMinutes: GRAPH_SUBSCRIPTION_MAX_MINUTES.DIRECTORY,
      recreateSubscription,
    });

    const result = await perform(
      createContext({ [FLOW_KEY]: "sub-1" }) as never,
      scheduledPayload(),
      params,
    );

    expect(recreateSubscription).not.toHaveBeenCalled();
    expect(result.crossFlowState).toBeUndefined();
  });

  it("creates nothing when none is left to renew and no recreate callback is given", async () => {
    const client = createMockClient([]);
    client.patch.mockRejectedValue(httpError(404));
    const perform = createMsWebhookPerformFN({
      createClient: () => client as never,
      renewalExpirationMinutes: DIRECTORY_RENEWAL_MINUTES,
    });

    const result = await perform(
      createContext({ [FLOW_KEY]: "lapsed" }) as never,
      scheduledPayload(),
      params,
    );

    expect(client.post).not.toHaveBeenCalled();
    expect(result.branch).toBe("Scheduled Renewal");
    expect(result.crossFlowState).toBeUndefined();
  });
});
