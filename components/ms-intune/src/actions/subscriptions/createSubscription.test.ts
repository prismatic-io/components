import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { msIntuneOAuth2 } from "../../connections";
import { getSubscriptionExamplePayload } from "../../examplePayloads";
import { createSubscription } from "./createSubscription";

const HOST = "https://graph.microsoft.com";
const PATH = "/v1.0/subscriptions";
const ACCESS_TOKEN = "test-access-token";

const connection = createConnection(
  msIntuneOAuth2,
  {
    authorizeUrl:
      "https://login.microsoftonline.com/common/oauth2/v2.0/authorize",
    tokenUrl: "https://login.microsoftonline.com/common/oauth2/v2.0/token",
    clientId: "test-client-id",
    clientSecret: "test-client-secret",
  },
  { access_token: ACCESS_TOKEN },
);

const createdSubscription = getSubscriptionExamplePayload.data;

const NOTIFICATION_URL = "https://example.com/webhook";
const LIFECYCLE_URL = "https://example.com/lifecycle";
const EXPIRATION = "2025-12-31T23:59:59.0000000Z";

const baseParams = {
  connection,
  changeType: ["created"],
  notificationUrl: NOTIFICATION_URL,
  resource: "users",
  expirationDateTime: EXPIRATION,
  lifecycleNotificationUrl: LIFECYCLE_URL,
  bodyFields: { clientState: "secret" },
};

describe("createSubscription", () => {
  afterEach(() => {
    nock.cleanAll();
    vi.useRealTimers();
  });

  test("lists existing subscriptions, then creates one per change type", async () => {
    const listScope = nock(HOST).get(PATH).reply(200, { value: [] });
    const createScope = nock(HOST)
      .post(PATH, {
        changeType: "created",
        notificationUrl: NOTIFICATION_URL,
        resource: "users",
        expirationDateTime: EXPIRATION,
        clientState: "secret",
        lifecycleNotificationUrl: LIFECYCLE_URL,
      })
      .reply(201, createdSubscription);

    const { result } = await invoke(createSubscription, baseParams);

    expect(listScope.isDone()).toBe(true);
    expect(createScope.isDone()).toBe(true);
    expect(result.data).toEqual([createdSubscription]);
  });

  test("rejects a change type an existing comma-separated subscription on the URL already covers", async () => {
    nock(HOST)
      .get(PATH)
      .reply(200, {
        value: [
          {
            id: "existing-sub",
            notificationUrl: NOTIFICATION_URL,
            resource: "users",
            changeType: "created, updated",
          },
        ],
      });
    const createScope = nock(HOST).post(PATH).reply(201, createdSubscription);

    await expect(
      invoke(createSubscription, { ...baseParams, changeType: ["updated"] }),
    ).rejects.toThrow(
      "Subscription of type updated already exists for this endpoint.",
    );
    expect(createScope.isDone()).toBe(false);
  });

  test("creates the subscription when the existing one on the URL covers other change types", async () => {
    nock(HOST)
      .get(PATH)
      .reply(200, {
        value: [
          {
            id: "existing-sub",
            notificationUrl: NOTIFICATION_URL,
            resource: "users",
            changeType: "created,updated",
          },
        ],
      });
    const createScope = nock(HOST)
      .post(PATH, (body) => body.changeType === "deleted")
      .reply(201, createdSubscription);

    const { result } = await invoke(createSubscription, {
      ...baseParams,
      changeType: ["deleted"],
    });

    expect(createScope.isDone()).toBe(true);
    expect(result.data).toEqual([createdSubscription]);
  });

  test("defaults the expiration and omits the lifecycle URL and body fields when they are blank", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-01-01T00:00:00.000Z"));
    nock(HOST).get(PATH).reply(200, { value: [] });
    const createScope = nock(HOST)
      .post(PATH, {
        changeType: "updated",
        notificationUrl: NOTIFICATION_URL,
        resource: "users",
        expirationDateTime: "2026-01-30T00:00:00.0000000Z",
      })
      .reply(201, createdSubscription);

    await invoke(createSubscription, {
      connection,
      changeType: ["updated"],
      notificationUrl: NOTIFICATION_URL,
      resource: "users",
      expirationDateTime: undefined,
      lifecycleNotificationUrl: undefined,
      bodyFields: {},
    });

    expect(createScope.isDone()).toBe(true);
  });

  test("posts one subscription per selected change type with the same body otherwise", async () => {
    nock(HOST).get(PATH).reply(200, { value: [] });
    const createdScope = nock(HOST)
      .post(PATH, {
        changeType: "created",
        notificationUrl: NOTIFICATION_URL,
        resource: "users",
        expirationDateTime: EXPIRATION,
        clientState: "secret",
        lifecycleNotificationUrl: LIFECYCLE_URL,
      })
      .reply(201, createdSubscription);
    const updatedScope = nock(HOST)
      .post(PATH, {
        changeType: "updated",
        notificationUrl: NOTIFICATION_URL,
        resource: "users",
        expirationDateTime: EXPIRATION,
        clientState: "secret",
        lifecycleNotificationUrl: LIFECYCLE_URL,
      })
      .reply(201, createdSubscription);

    await invoke(createSubscription, {
      ...baseParams,
      changeType: ["created", "updated"],
    });

    expect(createdScope.isDone()).toBe(true);
    expect(updatedScope.isDone()).toBe(true);
  });

  test("surfaces the failure when the API rejects the subscription", async () => {
    nock(HOST).get(PATH).reply(200, { value: [] });
    nock(HOST)
      .post(PATH)
      .reply(400, { error: { code: "InvalidRequest" } });

    await expect(invoke(createSubscription, baseParams)).rejects.toThrow();
  });
});
