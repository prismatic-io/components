import type { ActionContext, Connection } from "@prismatic-io/spectral";
import nock from "nock";
import {
  CLIENT_CREDENTIALS_USER_ID,
  clientCredentialsConnection,
  delegatedConnection,
  FLOW_NAME,
  GRAPH_HOST,
  NOTIFICATION_URL,
} from "../testHelpers";
import { mailFolderWebhook } from "./mailFolderWebhook";
import { webhookLifecycle } from "./webhookLifecycle";

const FLOW_KEY = "abc";

const connections = [
  ["delegated", delegatedConnection, "me"],
  ["client-credentials", clientCredentialsConnection, `users/${CLIENT_CREDENTIALS_USER_ID}`],
] as const;

const expectSubscription = () => {
  const sent: { resource?: string; clientState?: string } = {};
  nock(GRAPH_HOST)
    .post("/v1.0/subscriptions", (body) => Object.assign(sent, body) !== undefined)
    .reply(201, { id: "subscription-id", notificationUrl: NOTIFICATION_URL })
    .get("/v1.0/subscriptions")
    .reply(200, {
      value: [
        { id: "previous-id", notificationUrl: NOTIFICATION_URL },
        { id: "subscription-id", notificationUrl: NOTIFICATION_URL },
      ],
    })
    .delete("/v1.0/subscriptions/previous-id")
    .reply(204);
  return sent;
};

const deployContext = (): ActionContext =>
  ({
    flow: { id: "flow-id", name: FLOW_NAME },
    webhookUrls: { [FLOW_NAME]: NOTIFICATION_URL },
    debug: { enabled: false },
    logger: { info: () => undefined, warn: () => undefined },
    crossFlowState: {},
  }) as unknown as ActionContext;

beforeAll(() => nock.disableNetConnect());
afterAll(() => nock.enableNetConnect());
afterEach(() => nock.cleanAll());

describe.each(connections)("deploying with a %s connection", (_label, connection, owner) => {
  test("the Calendar Event Webhook subscribes to the mailbox's events", async () => {
    const sent = expectSubscription();

    const result = await webhookLifecycle.webhookLifecycleHandlers?.create?.(deployContext(), {
      connection: connection() as Connection,
      allowDuplicates: false,
      expirationDateTime: "",
    } as never);

    expect(sent.resource).toBe(`${owner}/events`);
    expect(nock.isDone()).toBe(true);
    expect(result).toEqual({
      crossFlowState: { [FLOW_KEY]: "subscription-id", [`${FLOW_KEY}:undeleted`]: "" },
    });
  });

  test.each([
    [undefined, "messages"],
    ["AAMkFolder=", "mailFolders/AAMkFolder=/messages"],
  ])("the Mail Message Webhook with folder %s subscribes to %s", async (folderId, path) => {
    const sent = expectSubscription();

    const result = await mailFolderWebhook.webhookLifecycleHandlers?.create?.(deployContext(), {
      connection: connection() as Connection,
      allowDuplicates: false,
      expirationDateTime: "",
      folderId,
      changeTypes: ["created"],
    } as never);

    expect(sent.resource).toBe(`${owner}/${path}`);
    expect(nock.isDone()).toBe(true);
    expect(result).toEqual({
      crossFlowState: { [FLOW_KEY]: "subscription-id", [`${FLOW_KEY}:undeleted`]: "" },
    });
  });
});

describe.each([
  ["Calendar Event Webhook", webhookLifecycle, {}],
  ["Mail Message Webhook", mailFolderWebhook, { changeTypes: ["created"] }],
] as const)("the %s Notification Secret", (_label, trigger, extraParams) => {
  test("is sent to Graph as clientState", async () => {
    const sent = expectSubscription();

    await trigger.webhookLifecycleHandlers?.create?.(deployContext(), {
      connection: delegatedConnection() as Connection,
      expirationDateTime: "",
      notificationSecret: "s3cret-value",
      ...extraParams,
    } as never);

    expect(sent.clientState).toBe("s3cret-value");
  });

  test("is left out when blank", async () => {
    const sent = expectSubscription();

    await trigger.webhookLifecycleHandlers?.create?.(deployContext(), {
      connection: delegatedConnection() as Connection,
      expirationDateTime: "",
      notificationSecret: undefined,
      ...extraParams,
    } as never);

    expect(sent.clientState).toBeUndefined();
  });
});
