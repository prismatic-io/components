import { createCalendar } from "./calendars/createCalendar";
import { deleteCalendar } from "./calendars/deleteCalendar";
import { deleteCalendarPermanently } from "./calendars/deleteCalendarPermanently";
import { getCalendar } from "./calendars/getCalendar";
import { listCalendar } from "./calendars/listCalendar";
import { createEvent } from "./events/createEvent";
import { deleteEvent } from "./events/deleteEvent";
import { getEvent } from "./events/getEvent";
import { listEvents } from "./events/listEvents";
import { updateEvent } from "./events/updateEvent";
import { rawRequest } from "./misc/rawRequest";

export default {
  listCalendar,
  createCalendar,
  getCalendar,
  deleteCalendar,
  deleteCalendarPermanently,
  listEvents,
  createEvent,
  getEvent,
  updateEvent,
  deleteEvent,
  rawRequest,
};
