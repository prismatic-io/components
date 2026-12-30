import type { calendar_v3 } from "@googleapis/calendar";
import type { Connection } from "@prismatic-io/spectral";

export interface PollEventsTriggerParams {
  connection: Connection;
  calendarId: string;
  lookBackDate: string;
}

export interface PollEventsTriggerState extends Record<string, unknown> {
  syncToken?: string;
  lastPolledAt?: string;
}

export interface ProcessedEvent {
  changeType: "created" | "updated" | "deleted" | "unknown";
  summary: string;
  id?: string;
  status?: string;
  start?: calendar_v3.Schema$EventDateTime;
  end?: calendar_v3.Schema$EventDateTime;
  created?: string;
  updated?: string;
  organizer?: string;
  attendees?: Array<{
    email?: string;
    responseStatus?: string;
    optional?: boolean;
  }>;
  location?: string;
  description?: string;
  recurringEventId?: string;
  htmlLink?: string;
}

export interface EventChangeSummary {
  totalChanges: number;
  created: number;
  updated: number;
  deleted: number;
  syncTokenAvailable: boolean;
  syncTokenUpdated?: boolean;
}

export interface CategorizedEventChanges {
  summary: EventChangeSummary;
  createdEvents: ProcessedEvent[];
  updatedEvents: ProcessedEvent[];
  deletedEvents: ProcessedEvent[];
  allChanges: ProcessedEvent[];
}

export interface EventChangesObject {
  createdEvents: ProcessedEvent[];
  updatedEvents: ProcessedEvent[];
  deletedEvents: ProcessedEvent[];
  allChanges: ProcessedEvent[];
}

export interface EventRecordChange {
  changeType: "created" | "updated" | "deleted" | "unknown";
  record: ProcessedEvent;
}

export interface PollEventsPage extends Record<string, unknown> {
  pageToken: string;
  drainStartedAt: string;
  syncToken?: string;
}

export type PollEventsCursor = PollEventsPage | null;
