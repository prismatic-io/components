import type { TriggerPayload } from "@prismatic-io/spectral";
import { WEBHOOK_DELETED_MESSAGE } from "../constants";
export const pushNotificationWebhookExamplePayload: { payload: TriggerPayload } = {
  payload: {
    headers: {
      Accept: "*/*",
      "Accept-Encoding": "gzip, deflate, br",
      Host: "hooks.example.io",
      "User-Agent": "APIs-Google; (+https://developers.google.com/webmasters/APIs-Google.html)",
      "X-Amz-Cf-Id": "_K9KZtNN78sy1aygl3nJuQ4OoMh65STAsLFsPGENcnm_l68C112345==",
      "X-Amzn-Trace-Id": "Root=1-64931762-5665c8324c471b204f212345",
      "X-Goog-Channel-Expiration": "Wed, 21 Jun 2023 16:28:01 GMT",
      "X-Goog-Channel-ID": "7f0419cf-5477-4bd5-bc86-2aa36af12345",
      "X-Goog-Message-Number": "96035",
      "X-Goog-Resource-ID": "jkkJZYhd8PPV6-Xto6QIo112345",
      "X-Goog-Resource-State": "change",
      "X-Goog-Resource-URI":
        "https://www.googleapis.com/drive/v3/changes?alt=json&pageToken=430&supportsAllDrives=true",
    },
    queryParameters: null,
    rawBody: {
      data: null,
      contentType: "application/octet-stream",
    },
    body: {
      data: null,
      contentType: "application/octet-stream",
    },
    pathFragment: "",
    webhookUrls: {
      "Flow 1": "https://hooks.example.io/trigger/WEBHOOK_ID",
    },
    webhookApiKeys: {
      "Flow 1": ["sample-api-key"],
    },
    invokeUrl: "https://hooks.example.io/trigger/WEBHOOK_ID",
    executionId: "SW5zdGFuY2VFeGVjdXRpb25SZXN1bHQ6MGRlZjk2ZjYtYzhhOS00MDgzLWJlOTUtZmIwZDMzNDQ12345",
    customer: {
      id: "testCustomerId",
      name: "Test Customer",
      externalId: "testCustomerExternalId",
    },
    instance: {
      id: "testInstanceId",
      name: "Test Instance",
    },
    user: {
      id: "testUserId",
      email: "testUserEmail@example.com",
      name: "Test User",
      externalId: "testUserExternalId",
    },
    integration: {
      id: "testIntegrationId",
      name: "Test Integration",
      versionSequenceId: "testVersionSequenceId",
      externalVersion: "testExternalVersion",
    },
    flow: {
      id: "testFlowId",
      name: "Test Flow Name",
      stableId: "testStableFlowId",
    },
    startedAt: "2024-01-15T00:00:00.000Z",
    globalDebug: false,
  },
};

export const createDriveWebhookExamplePayload = {
  data: {
    kind: "api#channel",
    id: "0a1b2c3d-4e5f-6a7b-8c9d-0e1f2a3b4c5d",
    resourceId: "jkkJZYhd8PPV6-Xto6QIo1abcde",
    type: "web_hook",
    address: "https://hooks.example.io/trigger/WEBHOOK_ID",
    expiration: "1426325213000",
  },
};

export const createFileWebhookExamplePayload = {
  data: {
    kind: "api#channel",
    id: "9f8e7d6c-5b4a-3210-9876-543210fedcba",
    resourceId: "o3hgv1538sdjfh1abcde",
    type: "web_hook",
    address: "https://hooks.example.io/trigger/WEBHOOK_ID",
    expiration: "1426325213000",
  },
};

export const deleteWebhookExamplePayload = {
  data: {
    success: true,
    id: "7f0419cf-5477-4bd5-bc86-2aa36af12345",
    message: WEBHOOK_DELETED_MESSAGE,
  },
};
