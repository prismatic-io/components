import type { TriggerPayload } from "@prismatic-io/spectral";

export const createWebhookExamplePayload = {
  data: {
    create_webhook: {
      id: "147295839",
      board_id: "2924980809",
      event: "create_item",
      config: null,
    },
  },
};

export const deleteWebhookExamplePayload = {
  data: {
    delete_webhook: {
      id: "147295839",
      board_id: "2924980809",
    },
  },
};

export const listWebhooksExamplePayload = {
  data: {
    webhooks: [
      {
        id: "147295839",
        board_id: "2924980809",
        event: "create_item",
        config: null,
      },
      {
        id: "147295840",
        board_id: "2924980809",
        event: "change_column_value",
        config: '{"columnId":"status"}',
      },
    ],
  },
};

export const selectWebhookExamplePayload = {
  result: [
    { label: "147295839 - create_item", key: "147295839" },
    { label: "147295840 - change_column_value", key: "147295840" },
  ],
};

export const webhookExamplePayload: {
  payload: TriggerPayload;
  branch: string;
} = {
  payload: {
    headers: {
      "Content-Type": "application/json",
      Authorization:
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.EXAMPLE_PAYLOAD.EXAMPLE_SIGNATURE",
      "User-Agent": "monday-webhooks",
    },
    queryParameters: {},
    rawBody: { data: null },
    body: {
      data: {
        event: {
          userId: 32002207,
          originalTriggerUuid: null,
          boardId: 2924980809,
          pulseId: 4277581981,
          pulseName: "Task 1",
          groupId: "topics",
          groupName: "Group Title",
          groupColor: "#579bfc",
          isTopGroup: true,
          columnValues: {},
          app: "monday",
          type: "create_pulse",
          triggerTime: "2026-05-21T14:00:00.000Z",
          subscriptionId: 147295839,
          triggerUuid: "b5ed2e17c530446a98b25b8e6f0d6a1f",
        },
      },
    },
    pathFragment: "",
    webhookUrls: {},
    webhookApiKeys: {},
    invokeUrl: "",
    executionId: "RXhhbXBsZUV4ZWN1dGlvblJlc3VsdElk",
    customer: {
      id: "testCustomerId",
      name: "Test Customer",
      externalId: "testExternalId",
    },
    instance: { id: "testInstanceId", name: "Test Instance" },
    user: {
      id: "testUserId",
      email: "user@example.com",
      name: "Test User",
      externalId: "testUserExternalId",
    },
    integration: {
      id: "testIntegrationId",
      name: "Test Integration",
      versionSequenceId: "1",
      externalVersion: "",
    },
    flow: { id: "testFlowId", name: "Test Flow", stableId: "testFlowStableId" },
    startedAt: "2024-01-15T00:00:00.000Z",
    globalDebug: false,
  },
  branch: "Notification",
};
