import type { TriggerPayload } from "@prismatic-io/spectral";

export const listOpsAlertsExamplePayload = {
  data: {
    values: [
      {
        id: "70413a06-38d6-4c85-92b8-5ebc900d42e2",
        tinyId: "1791",
        alias: "disk-usage-web-prod-01",
        message: "Disk usage at 95% on web-prod-01",
        status: "open",
        acknowledged: false,
        seen: true,
        tags: ["production", "disk"],
        snoozed: false,
        count: 79,
        lastOccuredAt: "2026-05-04T11:55:00.000Z",
        createdAt: "2026-05-04T08:00:00.000Z",
        updatedAt: "2026-05-04T11:55:00.000Z",
        source: "Datadog",
        owner: "monica@example.com",
        priority: "P2",
        responders: [{ type: "team", id: "team-1" }],
        entity: "",
        integrationType: "Datadog",
        integrationName: "Datadog Production",
        actions: [],
      },
    ],
    links: {
      next: "/v1/alerts?offset=20&size=20&sort=createdAt&order=desc",
    },
    count: 79,
  },
};

export const getOpsAlertExamplePayload = {
  data: {
    id: "70413a06-38d6-4c85-92b8-5ebc900d42e2",
    tinyId: "1791",
    alias: "disk-usage-web-prod-01",
    message: "Disk usage at 95% on web-prod-01",
    description:
      "Disk /var has crossed the 95% threshold and continues to grow.",
    status: "open",
    acknowledged: false,
    seen: true,
    tags: ["production", "disk"],
    snoozed: false,
    count: 79,
    lastOccuredAt: "2026-05-04T11:55:00.000Z",
    createdAt: "2026-05-04T08:00:00.000Z",
    updatedAt: "2026-05-04T11:55:00.000Z",
    source: "Datadog",
    owner: "monica@example.com",
    priority: "P2",
    responders: [{ type: "team", id: "team-1" }],
    extraProperties: { region: "us-east-1", host: "web-prod-01" },
  },
};

export const deleteOpsAlertExamplePayload = {
  data: {
    success: true,
    id: "70413a06-38d6-4c85-92b8-5ebc900d42e2",
    message: "Ops alert delete request accepted",
  },
};

export const createOpsAlertExamplePayload = {
  data: {
    result: "Request will be processed",
    took: 0.092,
    requestId: "8b7f1f8d-9b4c-4e2c-8e1d-2b5a7c9d0f1a",
  },
};

export const acknowledgeOpsAlertExamplePayload = {
  data: {
    result: "Request will be processed",
    took: 0.107,
    requestId: "8eb01b62-04a5-4d57-a4a8-602e6ef5deaf",
  },
};

export const closeOpsAlertExamplePayload = {
  data: {
    result: "Request will be processed",
    took: 0.214,
    requestId: "2b0b8a2a-9ca6-4b5d-a3b1-3b1f0ce15de0",
  },
};

export const snoozeOpsAlertExamplePayload = {
  data: {
    result: "Request will be processed",
    took: 0.083,
    requestId: "1de1f7a8-9e0e-4b13-a4a6-b7f5e4ed3f70",
  },
};

export const onNewOpsAlertExamplePayload: {
  payload: TriggerPayload;
  polledNoChanges?: boolean;
} = {
  payload: {
    headers: {},
    queryParameters: {},
    rawBody: { data: undefined, contentType: undefined },
    body: {
      data: [
        {
          id: "70413a06-38d6-4c85-92b8-5ebc900d42e2",
          tinyId: "1791",
          alias: "disk-usage-web-prod-01",
          message: "Disk usage at 95% on web-prod-01",
          status: "open",
          createdAt: "2026-05-04T08:00:00.000Z",
          acknowledged: false,
          seen: true,
          tags: ["production", "disk"],
          priority: "P2",
          source: "Datadog",
          owner: "monica@example.com",
        },
      ],
    },
    pathFragment: "",
    webhookUrls: {},
    webhookApiKeys: {},
    invokeUrl: "",
    executionId: "",
    customer: { id: "", name: "", externalId: "" },
    instance: { id: "", name: "" },
    user: { id: "", name: "", email: "", externalId: "" },
    integration: {
      id: "",
      name: "",
      versionSequenceId: "",
      externalVersion: "",
    },
    flow: { id: "", name: "", stableId: "" },
    startedAt: "2026-05-12T00:00:00.000Z",
    globalDebug: false,
  },
  polledNoChanges: false,
};
