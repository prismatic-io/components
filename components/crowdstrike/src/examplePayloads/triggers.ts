import type { FalconPollingResult } from "../types";
import { getAlertsExamplePayload } from "./alerts";

const alertExample = getAlertsExamplePayload.data.resources[0] as Record<
  string,
  string
>;

const basePayload = {
  headers: {},
  queryParameters: {},
  rawBody: { data: null },
  body: { data: null },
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
};

const createdAlertExample = {
  ...alertExample,
  composite_id:
    "0123456789abcdef0123456789abcdef:ind:0123456789abcdef:1234567890-13-1234567890",
  id: "ind:0123456789abcdef:1234567890-13-1234567890",
  created_timestamp: "2026-08-31T08:02:19Z",
  updated_timestamp: "2026-08-31T08:02:19Z",
};

export const newOrUpdatedAlertsExamplePayload: FalconPollingResult = {
  payload: {
    ...basePayload,
    body: {
      data: {
        createdRecords: [createdAlertExample],
        updatedRecords: [alertExample],
      },
    },
  },
  polledNoChanges: false,
};
