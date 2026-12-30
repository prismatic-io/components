import type { calendar_v3 } from "@googleapis/calendar";
import { CALENDAR_DELETED_MESSAGE } from "../constants";
import type { FormattedResponse } from "../types";

const calendarResource = {
  kind: "calendar#calendar",
  etag: '"exampleEtag"',
  id: "example@group.calendar.google.com",
  summary: "Team Calendar",
  description: "Shared team calendar",
  timeZone: "America/Chicago",
  conferenceProperties: { allowedConferenceSolutionTypes: ["hangoutsMeet"] },
};

const CALENDARS_URL = "https://www.googleapis.com/calendar/v3/calendars";

const CALENDAR_LIST_URL =
  "https://www.googleapis.com/calendar/v3/users/me/calendarList";

const JSON_HEADERS = { "content-type": "application/json; charset=UTF-8" };

export const listCalendarExamplePayload: {
  data: FormattedResponse<calendar_v3.Schema$CalendarList>;
} = {
  data: {
    data: {
      kind: "calendar#calendarList",
      etag: '"p32g9nb5bt6fok0g"',
      nextSyncToken: "CKiMr4bEx70CEhNqb2huLmRvZUBleGFtcGxlLmNvbQ==",
      items: [
        {
          kind: "calendar#calendarListEntry",
          etag: '"exampleEtag"',
          id: "example@group.calendar.google.com",
          summary: "Team Calendar",
          description: "Shared team calendar",
          timeZone: "America/Chicago",
          colorId: "14",
          backgroundColor: "#9fe1e7",
          foregroundColor: "#000000",
          selected: true,
          accessRole: "owner",
          defaultReminders: [{ method: "popup", minutes: 30 }],
        },
      ],
    },
    headers: JSON_HEADERS,
    status: 200,
    statusText: "OK",
    request: { responseURL: CALENDAR_LIST_URL },
  },
};

export const createCalendarExamplePayload: {
  data: FormattedResponse<calendar_v3.Schema$Calendar>;
} = {
  data: {
    data: calendarResource,
    headers: JSON_HEADERS,
    status: 200,
    statusText: "OK",
    request: { responseURL: CALENDARS_URL },
  },
};

export const getCalendarExamplePayload: {
  data: FormattedResponse<calendar_v3.Schema$Calendar>;
} = {
  data: {
    data: calendarResource,
    headers: JSON_HEADERS,
    status: 200,
    statusText: "OK",
    request: { responseURL: `${CALENDARS_URL}/${calendarResource.id}` },
  },
};

export const deleteCalendarExamplePayload: {
  data: FormattedResponse<unknown>;
} = {
  data: {
    data: "",
    headers: {},
    status: 204,
    statusText: "No Content",
    request: { responseURL: `${CALENDAR_LIST_URL}/${calendarResource.id}` },
  },
};

export const deleteCalendarPermanentlyExamplePayload = {
  data: {
    success: true,
    id: calendarResource.id,
    message: CALENDAR_DELETED_MESSAGE,
  },
};

export const selectCalendarExamplePayload = {
  result: [
    {
      label: "Holidays in United States",
      key: "en.usa#holiday@group.v.calendar.google.com",
    },
  ],
};
