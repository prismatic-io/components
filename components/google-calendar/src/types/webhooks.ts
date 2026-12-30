import type { calendar_v3 } from "@googleapis/calendar";
import type { ActionLogger, Connection } from "@prismatic-io/spectral";

export interface CalendarWatch {
  channelId: string;
  resourceId: string;
  expiration: string;
}

export interface ManageWatchParams {
  calendar: calendar_v3.Calendar;
  calendarId: string;
  webhookAddress: string;
  newChannelId: string;
  logger: ActionLogger;
  previousWatch?: CalendarWatch;
}

export interface StopWatchParams {
  calendar: calendar_v3.Calendar;
  channelId: string;
  resourceId: string;
}

export interface CalendarChangeEventsInputs {
  connection: Connection;
  calendarId: string;
}
