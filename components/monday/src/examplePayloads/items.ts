import type { TriggerPayload } from "@prismatic-io/spectral";

export const getItemsByColumnValueNewExamplePayload = {
  data: {
    items_by_column_values: [
      {
        id: "12345678912",
        name: "task #1",
        creator: {
          email: "john.doe@example.com",
        },
        updated_at: "2024-02-23T15:23:39Z",
        state: "active",
        column_values: [
          {
            id: "person",
            text: "John Doe",
            column: {
              description: null,
              title: "Person",
            },
            type: "people",
            value: '{"personsAndTeams":[{"id":12345678,"kind":"person"}]}',
          },
          {
            id: "status",
            text: "Working on it",
            column: {
              description: null,
              title: "Status",
            },
            type: "status",
            value:
              '{"index":0,"post_id":null,"changed_at":"2019-03-01T17:24:57.321Z"}',
          },
          {
            id: "date4",
            text: "2022-07-12",
            column: {
              description: null,
              title: "Date",
            },
            type: "date",
            value:
              '{"date":"2022-07-12","icon":null,"changed_at":"2022-07-11T20:27:58.362Z"}',
          },
          {
            id: "text",
            text: "This is a text column",
            column: {
              description: null,
              title: "Text",
            },
            type: "text",
            value: '"This is a text column"',
          },
          {
            id: "country",
            text: "United States",
            column: {
              description: null,
              title: "Country",
            },
            type: "country",
            value:
              '{"changed_at":"2024-02-23T15:23:39.043Z","countryCode":"US","countryName":"United States"}',
          },
        ],
      },
    ],
  },
};

export const pollChangesTriggerExamplePayload: {
  payload: TriggerPayload;
  polledNoChanges: boolean;
} = {
  payload: {
    headers: {},
    queryParameters: {},
    rawBody: { data: null },
    body: {
      data: {
        created: [
          {
            id: "4277581981",
            name: "Task 1",
            created_at: "2026-05-21T14:00:00Z",
            updated_at: "2026-05-21T14:00:00Z",
            state: "active",
          },
        ],
        updated: [
          {
            id: "4277581980",
            name: "Onboard new hire",
            created_at: "2026-04-10T09:15:00Z",
            updated_at: "2026-05-21T15:00:00Z",
            state: "active",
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
    flow: { id: "testFlowId", name: "Test Flow", stableId: "testFlowStableId" },
    startedAt: "2024-01-15T00:00:00.000Z",
    globalDebug: false,
  },
  polledNoChanges: false,
};
