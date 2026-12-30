import type { calendar_v3 } from "@googleapis/calendar";
import type { FormattedResponse } from "../types";

const eventResource = {
  kind: "calendar#event",
  etag: '"3181161784712000"',
  id: "20260101_q8ue475rr4p7opsd4c0lr7g5pg",
  status: "confirmed",
  htmlLink:
    "https://www.google.com/calendar/event?eid=MjAyNjAxMDFfcThlNDc1cnI0cDdvcHNkNGMwbHI3ZzVwZw",
  created: "2026-05-20T15:04:05.000Z",
  updated: "2026-05-20T15:04:05.000Z",
  summary: "Team Standup Meeting",
  description: "Discuss sprint progress and blockers",
  location: "Conference Room A, Building 3",
  creator: { email: "john.doe@example.com", self: true },
  organizer: { email: "john.doe@example.com", self: true },
  start: { dateTime: "2026-05-28T17:00:00-07:00", timeZone: "America/Chicago" },
  end: { dateTime: "2026-05-28T19:00:00-07:00", timeZone: "America/Chicago" },
  iCalUID: "20260101_q8ue475rr4p7opsd4c0lr7g5pg@google.com",
  sequence: 0,
  attendees: [
    { email: "john.doe@example.com", responseStatus: "accepted" },
    { email: "jane.smith@example.com", responseStatus: "needsAction" },
  ],
  reminders: { useDefault: true },
  eventType: "default",
};

const EVENTS_URL =
  "https://www.googleapis.com/calendar/v3/calendars/primary/events";

const JSON_HEADERS = { "content-type": "application/json; charset=UTF-8" };

export const listEventsExamplePayload: {
  data: FormattedResponse<calendar_v3.Schema$Events>;
} = {
  data: {
    data: {
      kind: "calendar#events",
      etag: '"p33c8n3rmtd8ou0o"',
      summary: "Team Calendar",
      description: "Shared team calendar",
      updated: "2026-05-20T15:04:05.000Z",
      timeZone: "America/Chicago",
      accessRole: "owner",
      defaultReminders: [{ method: "popup", minutes: 30 }],
      nextSyncToken: "CPDAlvWDx70CEPDAlvWDx70CGAU=",
      items: [eventResource],
    },
    headers: JSON_HEADERS,
    status: 200,
    statusText: "OK",
    request: { responseURL: EVENTS_URL },
  },
};

export const createEventExamplePayload: {
  data: FormattedResponse<calendar_v3.Schema$Event>;
} = {
  data: {
    data: eventResource,
    headers: JSON_HEADERS,
    status: 200,
    statusText: "OK",
    request: { responseURL: EVENTS_URL },
  },
};

export const getEventExamplePayload: {
  data: FormattedResponse<calendar_v3.Schema$Event>;
} = {
  data: {
    data: eventResource,
    headers: JSON_HEADERS,
    status: 200,
    statusText: "OK",
    request: { responseURL: `${EVENTS_URL}/${eventResource.id}` },
  },
};

export const updateEventExamplePayload: {
  data: FormattedResponse<calendar_v3.Schema$Event>;
} = {
  data: {
    data: eventResource,
    headers: JSON_HEADERS,
    status: 200,
    statusText: "OK",
    request: { responseURL: `${EVENTS_URL}/${eventResource.id}` },
  },
};

export const deleteEventExamplePayload: {
  data: FormattedResponse<unknown>;
} = {
  data: {
    data: "",
    headers: {},
    status: 204,
    statusText: "No Content",
    request: { responseURL: `${EVENTS_URL}/${eventResource.id}` },
  },
};

export const selectEventExamplePayload = {
  result: [
    {
      label: "New Year's Day (2020-01-01 to 2020-01-02)",
      key: "20200101_q8ue475rr4p7opsd4c0lr7g5pg",
    },
  ],
};

const createdEventChange = {
  changeType: "created" as const,
  id: eventResource.id,
  summary: eventResource.summary,
  status: eventResource.status,
  start: eventResource.start,
  end: eventResource.end,
  created: eventResource.created,
  updated: eventResource.updated,
  organizer: eventResource.organizer.email,
  attendees: eventResource.attendees,
  location: eventResource.location,
  description: eventResource.description,
  htmlLink: eventResource.htmlLink,
};

const updatedEventChange = {
  ...createdEventChange,
  changeType: "updated" as const,
  id: "20260102_h5vj3k2m9n8b7c6x4z1a0s9d8f",
  summary: "Sprint Planning",
  created: "2026-05-18T09:00:00.000Z",
  updated: "2026-05-20T16:30:00.000Z",
};

export const pollEventsTriggerExamplePayload = {
  branch: "default",
  payload: {
    headers: {},
    queryParameters: null,
    rawBody: {
      data: null,
      contentType: null,
    },
    paginationState: undefined as
      | { syncToken?: string; pageToken: string; drainStartedAt: string }
      | undefined,
    body: {
      data: {
        changes: {
          summary: {
            totalChanges: 2,
            created: 1,
            updated: 1,
            deleted: 0,
            syncTokenAvailable: true,
          },
          createdEvents: [createdEventChange],
          updatedEvents: [updatedEventChange],
          deletedEvents: [],
          allChanges: [createdEventChange, updatedEventChange],
        },
        calendarId: "example@group.calendar.google.com",
        syncToken: "exampleSyncToken",
      },
    },
    pathFragment: "",
    webhookUrls: {},
    webhookApiKeys: {},
    invokeUrl: "",
    executionId:
      "RXhhbXBsZUV4ZWN1dGlvblJlc3VsdElkMTIzNDU2Nzg5MDEyMzQ1Njc4OTAxMjM0NTY=",
    customer: {
      id: "testCustomerId",
      name: "Test Customer",
      externalId: "testCustomerExternalId",
    },
    instance: {
      id: "SW5zdGFuY2U6OGRiNWQ4NmYtMjBkYS00MzI5LWI2MmMtM2ZhOWFiNDUwYjUw",
      name: "Google Calendar - Polling Events",
    },
    user: {
      id: "testUserId",
      email: "testUserEmail@example.com",
      name: "Test User",
      externalId: "testUserExternalId",
    },
    integration: {
      id: "SW50ZWdyYXRpb246ZDk2YzcxNmItODFmMS00NmQ4LTk0NzItNDU3NDZmMzg2Mjgw",
      name: "Google Calendar - DEV",
      versionSequenceId: "testIntegrationVersionSequenceId",
      externalVersion: "",
    },
    flow: {
      id: "SW50ZWdyYXRpb25GbG93OmM4Y2IzY2UwLTFjYTUtNDVhZC04Yjc1LWNmNDc4YWE1Y2RlYQ==",
      name: "Poll Events",
      stableId: "test-flow-stable-id",
    },
    startedAt: "2026-01-07 14:22:38.313677+00",
    globalDebug: false,
  },
  polledNoChanges: false,
};

export const calendarChangeEventsExamplePayload = {
  branch: "Push Notifications",
  payload: {
    headers: {
      Accept: "*/*",
      "Accept-Encoding": "gzip, deflate, br",
      Host: "hooks.example.com",
      "User-Agent":
        "APIs-Google; (+https://developers.google.com/webmasters/APIs-Google.html)",
      "X-Amz-Cf-Id":
        "ExampleCloudFrontId123456789012345678901234567890123456==",
      "X-Amzn-Trace-Id": "Root=1-12345678-abcdef0123456789abcdef01",
      "X-Forwarded-For": "192.0.2.1, 198.51.100.1",
      "X-Goog-Changed": "content,properties",
      "X-Goog-Channel-Expiration": "Wed, 07 Jan 2026 07:10:37 GMT",
      "X-Goog-Channel-ID": "12345678-abcd-1234-abcd-123456789012",
      "X-Goog-Message-Number": "123456",
      "X-Goog-Resource-ID": "ExampleResourceId1234567890",
      "X-Goog-Resource-State": "exists",
      "X-Goog-Resource-URI":
        "https://www.googleapis.com/calendar/v3/calendars/primary/events?alt=json",
    },
    queryParameters: null,
    rawBody: {
      data: null,
      contentType: "application/octet-stream",
    },
    body: {
      data: {
        calendar: {
          id: "primary",
          summary: "Example Calendar",
          description: "This is an example calendar",
          timeZone: "America/Chicago",
        },
        changes: {
          summary: {
            totalChanges: 2,
            created: 1,
            updated: 1,
            deleted: 0,
            syncTokenAvailable: true,
            syncTokenUpdated: true,
          },
          createdEvents: [createdEventChange],
          updatedEvents: [updatedEventChange],
          deletedEvents: [],
          allChanges: [createdEventChange, updatedEventChange],
        },
        notification: {
          resourceState: "exists",
          changedFields: "content,properties",
          resourceId: "ExampleResourceId1234567890",
          timestamp: "2026-01-07T14:26:35.618Z",
        },
      },
      contentType: "application/octet-stream",
    },
    pathFragment: "",
    webhookUrls: {
      "Calendar Change Events":
        "https://hooks.example.com/trigger/RXhhbXBsZUluc3RhbmNlRmxvd0NvbmZpZ0lkMTIzNDU2Nzg5MDEyMzQ1Njc4OTA=",
    },
    webhookApiKeys: {
      "Calendar Change Events": [],
    },
    invokeUrl:
      "https://hooks.example.com/trigger/RXhhbXBsZUluc3RhbmNlRmxvd0NvbmZpZ0lkMTIzNDU2Nzg5MDEyMzQ1Njc4OTA=",
    executionId:
      "RXhhbXBsZUV4ZWN1dGlvblJlc3VsdElkMTIzNDU2Nzg5MDEyMzQ1Njc4OTAxMjM0NTY=",
    customer: {
      id: "testCustomerId",
      name: "Test Customer",
      externalId: "testCustomerExternalId",
    },
    instance: {
      id: "SW5zdGFuY2U6OGRiNWQ4NmYtMjBkYS00MzI5LWI2MmMtM2ZhOWFiNDUwYjUw",
      name: "Google Calendar - DEV - Calendar Change Events",
    },
    user: {
      id: "testUserId",
      email: "testUserEmail@example.com",
      name: "Test User",
      externalId: "testUserExternalId",
    },
    integration: {
      id: "SW50ZWdyYXRpb246ZDk2YzcxNmItODFmMS00NmQ4LTk0NzItNDU3NDZmMzg2Mjgw",
      name: "Google Calendar - DEV",
      versionSequenceId: "testIntegrationVersionSequenceId",
      externalVersion: "",
    },
    flow: {
      id: "SW50ZWdyYXRpb25GbG93OmM4Y2IzY2UwLTFjYTUtNDVhZC04Yjc1LWNmNDc4YWE1Y2RlYQ==",
      name: "Calendar Change Events",
      stableId: "test-flow-stable-id",
    },
    startedAt: "2026-01-07 14:22:38.313677+00",
    globalDebug: false,
  },
  response: { statusCode: 200, contentType: "application/json" },
};
