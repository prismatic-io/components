import type { TriggerPayload } from "@prismatic-io/spectral";
import type { pubsub_v1 } from "googleapis";

export const getSubscriptionExamplePayload: { data: pubsub_v1.Schema$Subscription } = {
  data: {
    name: "projects/my-gcp-project-123456/subscriptions/order-processor",
    topic: "projects/my-gcp-project-123456/topics/order-events",
    pushConfig: {
      pushEndpoint: "https://example.com/webhook/pubsub",
      attributes: {
        "x-goog-version": "v1",
      },
      oidcToken: {
        serviceAccountEmail: "my-service-account@my-project.iam.gserviceaccount.com",
        audience: "https://example.com",
      },
    },
    ackDeadlineSeconds: 60,
    retainAckedMessages: false,
    messageRetentionDuration: "604800s",
    labels: {
      environment: "production",
      application: "order-processing",
    },
    enableMessageOrdering: true,
    expirationPolicy: {
      ttl: "2678400s",
    },
    filter: 'attributes.environment = "production"',
    deadLetterPolicy: {
      deadLetterTopic: "projects/my-gcp-project-123456/topics/dead-letter-topic",
      maxDeliveryAttempts: 5,
    },
    retryPolicy: {
      minimumBackoff: "10s",
      maximumBackoff: "600s",
    },
    detached: false,
    enableExactlyOnceDelivery: true,
    topicMessageRetentionDuration: "86400s",
    state: "ACTIVE",
  },
};

export const createSubscriptionExamplePayload = getSubscriptionExamplePayload;

export const updateSubscriptionExamplePayload = getSubscriptionExamplePayload;

export const listSubscriptionsExamplePayload: {
  data: pubsub_v1.Schema$ListSubscriptionsResponse;
} = {
  data: {
    subscriptions: [
      {
        name: "projects/my-gcp-project-123456/subscriptions/order-processor",
        topic: "projects/my-gcp-project-123456/topics/order-events",
        pushConfig: {
          pushEndpoint: "https://example.com/webhook/pubsub",
        },
        ackDeadlineSeconds: 60,
        messageRetentionDuration: "604800s",
        labels: {
          environment: "production",
          application: "order-processing",
        },
        state: "ACTIVE",
      },
      {
        name: "projects/my-gcp-project-123456/subscriptions/analytics-consumer",
        topic: "projects/my-gcp-project-123456/topics/user-activity",
        pushConfig: {},
        ackDeadlineSeconds: 10,
        messageRetentionDuration: "86400s",
        labels: {
          environment: "production",
          team: "analytics",
        },
        state: "ACTIVE",
      },
    ],
    nextPageToken: "CAESGwoKcHJvamVjdHMvMRIMc3Vic2NyaXB0aW9ucw",
  },
};

export const deleteSubscriptionExamplePayload = {
  data: {},
};

export const pullMessagesExamplePayload: { data: pubsub_v1.Schema$PullResponse } = {
  data: {
    receivedMessages: [
      {
        ackId: "RUFeQBJMNxkESVMrQwsqWBFOBCEhPjA-RVNEUAYWLF1GSFE3BjYXfHhRDk9eIz81IChFEhQKFF",
        message: {
          data: "eyJvcmRlcklkIjogIjEyMzQ1IiwgImN1c3RvbWVySWQiOiAiNjc4OTAiLCAidG90YWwiOiAxMjMuNDV9",
          attributes: {
            environment: "production",
            orderId: "12345",
            customerId: "67890",
          },
          messageId: "1234567890123456",
          publishTime: "2024-01-16T10:30:00.123Z",
          orderingKey: "customer-67890",
        },
      },
      {
        ackId: "RUFeQBJMNxkESVMrQwsqWBFOBCEhPjA-RVNEUAYWLF1GSFE3BjYXfHhRDk9eIz81IChFEhQKGG",
        message: {
          data: "eyJvcmRlcklkIjogIjEyMzQ2IiwgImN1c3RvbWVySWQiOiAiNjc4OTEiLCAidG90YWwiOiA0NTYuNzh9",
          attributes: {
            environment: "production",
            orderId: "12346",
            customerId: "67891",
          },
          messageId: "1234567890123457",
          publishTime: "2024-01-16T10:30:05.456Z",
          orderingKey: "customer-67891",
        },
      },
    ],
  },
};

export const updatePushConfigExamplePayload = {
  data: {},
};

export const createWebhookSubscriptionExamplePayload: {
  data: pubsub_v1.Schema$Subscription & { alreadyExisted: boolean };
} = {
  data: {
    name: "projects/my-gcp-project-123456/subscriptions/webhook-subscriber",
    topic: "projects/my-gcp-project-123456/topics/order-events",
    pushConfig: {
      pushEndpoint: "https://hooks.example.com/webhook/abc123",
      attributes: {
        "x-goog-version": "v1",
      },
    },
    ackDeadlineSeconds: 10,
    messageRetentionDuration: "604800s",
    state: "ACTIVE",
    alreadyExisted: false,
  },
};

export const subscriptionsExamplePayload = {
  result: [
    {
      label:
        "projects/my-gcp-project-123456/subscriptions/order-processor / projects/my-gcp-project-123456/topics/order-events",
      key: "projects/my-gcp-project-123456/subscriptions/order-processor",
    },
  ],
};

export const myTriggerExamplePayload: {
  payload: TriggerPayload;
  response: { statusCode: number; contentType: string };
} = {
  payload: {
    headers: {
      "Content-Type": "application/json",
    },
    queryParameters: {},
    rawBody: { data: null },
    body: {
      data: {
        message: {
          attributes: {
            environment: "production",
            orderId: "12347",
          },
          data: "eyJvcmRlcklkIjoiMTIzNDciLCJjdXN0b21lcklkIjoiNjc4OTIiLCJ0b3RhbCI6ODkuNX0=",
          messageId: "2070443601311540",
          message_id: "2070443601311540",
          publishTime: "2024-01-16T10:31:12.749Z",
          publish_time: "2024-01-16T10:31:12.749Z",
        },
        subscription: "projects/my-gcp-project-123456/subscriptions/webhook-subscriber",
      },
    },
    pathFragment: "",
    webhookUrls: {},
    webhookApiKeys: {},
    invokeUrl: "",
    executionId: "RXhhbXBsZUV4ZWN1dGlvblJlc3VsdElk",
    customer: { id: "testCustomerId", name: "Test Customer", externalId: "testExternalId" },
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
  response: { statusCode: 200, contentType: "application/json" },
};
