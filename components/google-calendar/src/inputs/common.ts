import { input, util } from "@prismatic-io/spectral";
import {
  cleanIntUnlessEmpty,
  cleanStringUnlessEmpty,
  toOptionalString,
} from "../utils";

export const calendarId = input({
  label: "Calendar ID",
  type: "string",
  required: true,
  placeholder: "Enter Calendar ID",
  example: "en.usa#holiday@group.v.calendar.google.com",
  comments:
    "The unique identifier of the calendar. Use 'primary' for the user's primary calendar.",
  clean: util.types.toString,
  dataSource: "selectCalendar",
});

export const timeZone = input({
  label: "Time Zone",
  type: "string",
  required: true,
  placeholder: "Enter timezone (IANA format)",
  example: "America/Chicago",
  comments:
    "The timezone of the event in IANA Time Zone Database format. See [IANA timezone list](https://www.iana.org/time-zones).",
  clean: util.types.toString,
});

export const summary = input({
  label: "Summary",
  type: "string",
  required: true,
  placeholder: "Enter event summary",
  example: "Team Standup Meeting",
  comments: "The title or summary of the event.",
  clean: toOptionalString,
});

export const description = input({
  label: "Description",
  type: "string",
  required: true,
  placeholder: "Enter event description",
  example: "Discuss sprint progress and blockers",
  comments: "A detailed description of the event.",
  clean: toOptionalString,
});

export const maxResults = input({
  label: "Max Results",
  type: "string",
  required: false,
  placeholder: "Enter maximum number of results (1-250)",
  comments: "Maximum number of results to return (1-250).",
  example: "50",
  clean: cleanIntUnlessEmpty,
});

export const pageToken = input({
  label: "Page Token",
  type: "string",
  required: false,
  placeholder: "Enter page token from previous response",
  comments:
    "Pagination token returned from a previous request to retrieve the next page of results.",
  example: "lslTXFcbLQKkb0vP9Kgh5hy0Y0OnC7Z9ZPHPwPmMnxSk3eiDRMkct7D8E",
  clean: cleanStringUnlessEmpty,
});

export const connectionInput = input({
  label: "Connection",
  type: "connection",
  required: true,
  comments: "The Google Calendar connection to use.",
});

export const fetchAll = input({
  label: "Fetch All",
  type: "boolean",
  required: false,
  comments:
    "When true, automatically fetches all pages of results using pagination. Ignores the 'Max Results' and 'Page Token' inputs.",
  default: "false",
  clean: util.types.toBool,
});
