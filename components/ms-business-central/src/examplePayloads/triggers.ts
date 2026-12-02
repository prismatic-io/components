import type { TriggerPayload } from "@prismatic-io/spectral";

export const pollChangesTriggerExamplePayload: { payload: TriggerPayload } = {
  payload: {
    headers: {},
    queryParameters: {},
    rawBody: { data: null },
    body: {
      data: {
        created: [],
        updated: [
          {
            id: "5247fc6c-2f35-ef11-840b-002248241214",
            number: "1900-S",
            displayName: "PARIS Guest Chair, black",
            displayName2: "",
            type: "Inventory",
            itemCategoryId: "00000000-0000-0000-0000-000000000000",
            itemCategoryCode: "",
            blocked: false,
            gtin: "",
            inventory: 0,
            unitPrice: 192.8,
            priceIncludesTax: false,
            unitCost: 150.2,
            taxGroupId: "00000000-0000-0000-0000-000000000000",
            taxGroupCode: "",
            baseUnitOfMeasureId: "f957e220-e60b-ef11-9f8e-6045bdc8c192",
            baseUnitOfMeasureCode: "PCS",
            generalProductPostingGroupId: "9240ba25-e60b-ef11-9f8e-6045bdc8c192",
            generalProductPostingGroupCode: "RETAIL",
            inventoryPostingGroupId: "e557e220-e60b-ef11-9f8e-6045bdc8c192",
            inventoryPostingGroupCode: "RESALE",
            lastModifiedDateTime: "2026-05-23T10:30:00Z",
          },
        ],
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
    flow: { id: "testFlowId", stableId: "testFlowStableId", name: "Test Flow" },
    startedAt: "2024-01-15T00:00:00.000Z",
    globalDebug: false,
  },
};

const customersNotificationBody = {
  value: [
    {
      subscriptionId: "ba1cba0177854a6091865452e017742b",
      clientState: "",
      expirationDateTime: "2025-01-18T21:48:39Z",
      resource:
        "api/v2.0/companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/customers(8ba01a7a-5734-ef11-8409-7c1e5213ec0e)",
      changeType: "created",
      lastModifiedDateTime: "2025-01-16T14:02:11.307Z",
    },
    {
      subscriptionId: "ba1cba0177854a6091865452e017742b",
      clientState: "",
      expirationDateTime: "2025-01-18T21:48:39Z",
      resource:
        "api/v2.0/companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/customers(7e57e220-e60b-ef11-9f8e-6045bdc8c192)",
      changeType: "updated",
      lastModifiedDateTime: "2025-01-16T14:02:16.540Z",
    },
  ],
};

const webhookTriggerEnvelope: Omit<TriggerPayload, "headers" | "body"> = {
  queryParameters: {},
  rawBody: { data: null },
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
  flow: { id: "testFlowId", stableId: "testFlowStableId", name: "Test Flow" },
  startedAt: "2024-01-15T00:00:00.000Z",
  globalDebug: false,
};

export const webhookExamplePayload: { payload: TriggerPayload; branch: string } = {
  payload: {
    ...webhookTriggerEnvelope,
    headers: { "Content-Type": "application/json" },
    body: { data: customersNotificationBody },
  },
  branch: "Notification",
};

export const webhookReceiverExamplePayload: { payload: TriggerPayload } = {
  payload: {
    ...webhookTriggerEnvelope,
    headers: { "Content-Type": "application/json" },
    body: { data: customersNotificationBody },
  },
};
