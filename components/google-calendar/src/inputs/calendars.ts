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

export const createCalendarInputs = {
  summary: { ...summary, comments: "The title of the calendar." },
  description: {
    ...description,
    comments: "The description of the calendar.",
  },
  timeZone: {
    ...timeZone,
    comments:
      "The time zone of the calendar in IANA Time Zone Database format, such as America/Chicago.",
  },
  googleConnection: connectionInput,
};

export const deleteCalendarInputs = {
  calendarId,
  connection: connectionInput,
};

export const deleteCalendarPermanentlyInputs = {
  connection: connectionInput,
  calendarId: {
    ...calendarId,
    comments:
      "The secondary calendar to delete. The authenticated user must own it. The primary calendar cannot be deleted.",
  },
};

export const getCalendarInputs = {
  connection: connectionInput,
  calendarId,
};

export const listCalendarInputs = {
  connection: connectionInput,
  fetchAll,
  pageToken,
  maxResults,
};
