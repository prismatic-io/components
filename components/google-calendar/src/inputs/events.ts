import { input, util } from "@prismatic-io/spectral";
import {
  cleanAttendees,
  cleanIntUnlessEmpty,
  cleanStringUnlessEmpty,
  toOptionalString,
} from "../utils";
import {
  calendarId,
  connectionInput,
  description,
  fetchAll,
  maxResults,
  pageToken,
  summary,
  timeZone,
} from "./common";

export const startTime = input({
  label: "Start Time",
  type: "string",
  required: true,
  placeholder: "Enter start time (ISO 8601 format)",
  example: "2026-05-28T17:00:00-07:00",
  comments:
    "The start time of the event in ISO 8601 format with timezone offset.",
  clean: util.types.toString,
});

export const endTime = input({
  label: "End Time",
  type: "string",
  required: true,
  placeholder: "Enter end time (ISO 8601 format)",
  example: "2026-05-28T19:00:00-07:00",
  comments:
    "The end time of the event in ISO 8601 format with timezone offset.",
  clean: util.types.toString,
});

export const attendees = input({
  label: "Attendees",
  type: "code",
  language: "json",
  required: false,
  placeholder: "Enter attendees as a JSON array",
  example: JSON.stringify(
    [
      { email: "john.doe@example.com", optional: false },
      { email: "jane.smith@example.com", optional: true },
    ],
    null,
    2
  ),
  comments:
    "Array of attendee objects with email addresses and optional flags. See [Google Calendar Events API](https://developers.google.com/workspace/calendar/api/v3/reference/events/insert) for full schema.",
  clean: cleanAttendees,
});

export const remindMethod = input({
  label: "Remind Method",
  type: "string",
  model: [
    {
      label: "Email",
      value: "email",
    },
    {
      label: "Popup",
      value: "popup",
    },
  ],
  required: false,
  placeholder: "Select reminder method",
  comments:
    "How to send the event reminder. Only used when 'Default Reminder' is false.",
  clean: util.types.toString,
});

export const remindMinutes = input({
  label: "Remind Before (minutes)",
  type: "string",
  required: false,
  placeholder: "Enter minutes before event",
  example: "30",
  comments:
    "Number of minutes before the event to send the reminder. Only used when 'Default Reminder' is false.",
  clean: util.types.toString,
});

export const eventLocation = input({
  label: "Event Location",
  type: "string",
  required: false,
  placeholder: "Enter event location",
  example: "Conference Room A, Building 3",
  comments: "The physical or virtual location of the event.",
  clean: toOptionalString,
});

export const eventId = input({
  label: "Event ID",
  type: "string",
  required: true,
  placeholder: "Enter Event ID",
  dataSource: "selectEvent",
  example: "20260101_q8ue475rr4p7opsd4c0lr7g5pg",
  comments: "The unique identifier of the event.",
  clean: util.types.toString,
});

export const useDefaultReminder = input({
  label: "Default Reminder",
  type: "boolean",
  required: true,
  comments:
    "When true, the event uses the default reminder settings from the calendar.",
  clean: util.types.toBool,
});

export const syncToken = input({
  label: "Sync Token",
  type: "string",
  required: false,
  placeholder: "Enter sync token from previous response",
  comments:
    "Token for retrieving only resources modified since the last sync request.",
  example: "lslTXFcbLQKkb0vP9Kgh5hy0Y0OnC7Z9ZPHPwPmMnxSk3eiDRMkct7D8E",
  clean: cleanStringUnlessEmpty,
});

export const addConferenceEvent = input({
  label: "Add Conference Event",
  type: "boolean",
  default: "false",
  required: false,
  comments: "When true, creates a Google Meet conference link for the event.",
  clean: util.types.toBool,
});

export const sendUpdates = input({
  label: "Send Updates",
  type: "string",
  model: [
    {
      label: "",
      value: "",
    },
    {
      label: "All",
      value: "all",
    },
    {
      label: "External Only",
      value: "externalOnly",
    },
    {
      label: "None",
      value: "none",
    },
  ],
  required: false,
  default: "",
  comments:
    "Guests who should receive notifications about the creation of the event. Note that some emails might still be sent.",
  clean: util.types.toString,
});

const maxAttendees = input({
  label: "Max Attendees",
  type: "string",
  required: false,
  placeholder: "Enter maximum attendees",
  example: "10",
  comments:
    "Maximum number of attendees to include in the response. If there are more attendees, only the participant is returned.",
  clean: cleanIntUnlessEmpty,
});

const orderBy = input({
  label: "Order By",
  type: "string",
  model: [
    { label: "Start Time", value: "startTime" },
    { label: "Updated", value: "updated" },
  ],
  required: false,
  placeholder: "Select sort order",
  comments:
    "The order of events returned in the result. Default is an unspecified, stable order.",
  clean: cleanStringUnlessEmpty,
});

const q = input({
  label: "Query",
  type: "string",
  required: false,
  placeholder: "Enter search terms",
  example: "team meeting",
  comments:
    "Free text search terms to find events matching in summary, description, location, or attendee fields.",
  clean: cleanStringUnlessEmpty,
});

const showDeleted = input({
  label: "Show Deleted",
  type: "boolean",
  default: "false",
  required: false,
  comments: "When true, includes deleted events in the response.",
  clean: util.types.toBool,
});

const showHiddenInvitations = input({
  label: "Show Hidden Invitations",
  type: "boolean",
  required: false,
  comments: "When true, includes hidden invitations in the response.",
  clean: util.types.toBool,
});

const singleEvents = input({
  label: "Single Events",
  type: "boolean",
  default: "false",
  required: false,
  comments:
    "When true, expands recurring events into instances and returns only single one-off events and instances, not the underlying recurring events.",
  clean: util.types.toBool,
});

const timeMin = input({
  label: "Time Min",
  type: "string",
  required: false,
  placeholder: "Enter start time (ISO 8601 format)",
  example: "2026-06-03T10:00:00-07:00",
  comments:
    "Lower bound for filtering events by end time. Must be in ISO 8601 format with timezone offset.",
  clean: cleanStringUnlessEmpty,
});

const timeMax = input({
  label: "Time Max",
  type: "string",
  required: false,
  placeholder: "Enter end time (ISO 8601 format)",
  example: "2026-06-03T10:00:00-07:00",
  comments:
    "Upper bound for filtering events by start time. Must be in ISO 8601 format with timezone offset.",
  clean: cleanStringUnlessEmpty,
});

const updatedMin = input({
  label: "Updated Min",
  type: "string",
  required: false,
  placeholder: "Enter minimum update time (RFC 3339)",
  example: "2026-01-01T00:00:00Z",
  comments:
    "Lower bound for filtering by last modification time (RFC 3339 format). Deleted entries since this time are always included regardless of 'Show Deleted' setting.",
  clean: cleanStringUnlessEmpty,
});

const responseTimeZone = input({
  label: "Time Zone",
  type: "string",
  required: false,
  placeholder: "Enter timezone (IANA format)",
  example: "America/Chicago",
  comments: "Time zone used in the response.",
  clean: cleanStringUnlessEmpty,
});

export const createEventInputs = {
  connection: connectionInput,
  calendarId,
  summary,
  description,
  timeZone,
  startTime,
  endTime,
  eventLocation,
  attendees,
  useDefaultReminder,
  remindMethod,
  remindMinutes,
  addConferenceEvent,
  sendUpdates,
};

export const deleteEventInputs = {
  calendarId,
  eventId,
  connection: connectionInput,
  sendUpdates: {
    ...sendUpdates,
    comments:
      "Guests who should receive notifications about the deletion of the event.",
  },
};

export const getEventInputs = {
  calendarId,
  eventId,
  connection: connectionInput,
};

export const listEventsInputs = {
  googleConnection: connectionInput,
  calendarId,
  fetchAll,
  maxResults,
  pageToken,
  syncToken,
  maxAttendees,
  orderBy,
  q,
  showDeleted,
  showHiddenInvitations,
  singleEvents,
  timeMin,
  timeMax,
  updatedMin,
  timeZone: responseTimeZone,
};

export const updateEventInputs = {
  connection: connectionInput,
  calendarId,
  eventId,
  timeZone,
  startTime,
  endTime,
  summary: { ...summary, required: false },
  description: { ...description, required: false },
  eventLocation: { ...eventLocation, required: false },
  attendees,
  useDefaultReminder,
  remindMethod,
  remindMinutes,
  sendUpdates: {
    ...sendUpdates,
    comments:
      "Guests who should receive notifications about the event update (for example, title changes, etc.).",
  },
};
