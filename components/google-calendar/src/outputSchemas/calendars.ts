import {
  buildEnvelopeSchema,
  deleteResultSchema,
  emptyBodyEnvelopeSchema,
  eventReminderSchema,
} from "./common";

const eventLabelSchema = {
  type: "object" as const,
  properties: {
    id: {
      type: "string",
    },
    backgroundColor: {
      type: "string",
    },
    name: {
      type: "string",
    },
  },
};

const labelPropertiesSchema = {
  type: "object" as const,
  properties: {
    eventLabels: {
      type: "array",
      items: eventLabelSchema,
    },
  },
};

const conferencePropertiesSchema = {
  type: "object" as const,
  properties: {
    allowedConferenceSolutionTypes: {
      type: "array",
      items: {
        type: "string",
      },
    },
  },
};

export const calendarSchema = {
  type: "object" as const,
  properties: {
    labelProperties: labelPropertiesSchema,
    summary: {
      type: "string",
    },
    id: {
      type: "string",
    },
    description: {
      type: "string",
    },
    autoAcceptInvitations: {
      type: "boolean",
    },
    conferenceProperties: conferencePropertiesSchema,
    dataOwner: {
      type: "string",
    },
    kind: {
      type: "string",
    },
    location: {
      type: "string",
    },
    workingHours: {
      type: "object",
      properties: {
        availableTimes: {
          type: "array",
          items: {
            type: "object",
            properties: {
              dayOfWeek: {
                type: "string",
              },
              periodStart: {
                type: "integer",
              },
              periodEnd: {
                type: "integer",
              },
            },
          },
        },
        workingHoursEnabled: {
          type: "boolean",
        },
      },
    },
    etag: {
      type: "string",
    },
    timeZone: {
      type: "string",
    },
  },
};

const calendarNotificationSchema = {
  type: "object" as const,
  properties: {
    method: {
      type: "string",
    },
    type: {
      type: "string",
    },
  },
};

export const calendarListEntrySchema = {
  type: "object" as const,
  properties: {
    defaultReminders: {
      type: "array",
      items: eventReminderSchema,
    },
    etag: {
      type: "string",
    },
    selected: {
      type: "boolean",
    },
    primary: {
      type: "boolean",
    },
    summary: {
      type: "string",
    },
    dataOwner: {
      type: "string",
    },
    description: {
      type: "string",
    },
    location: {
      type: "string",
    },
    conferenceProperties: conferencePropertiesSchema,
    colorId: {
      type: "string",
    },
    timeZone: {
      type: "string",
    },
    backgroundColor: {
      type: "string",
    },
    summaryOverride: {
      type: "string",
    },
    accessRole: {
      type: "string",
    },
    deleted: {
      type: "boolean",
    },
    autoAcceptInvitations: {
      type: "boolean",
    },
    kind: {
      type: "string",
    },
    notificationSettings: {
      type: "object",
      properties: {
        notifications: {
          type: "array",
          items: calendarNotificationSchema,
        },
      },
    },
    id: {
      type: "string",
    },
    foregroundColor: {
      type: "string",
    },
    hidden: {
      type: "boolean",
    },
  },
};

export const calendarListSchema = {
  type: "object" as const,
  properties: {
    nextSyncToken: {
      type: "string",
    },
    items: {
      type: "array",
      items: calendarListEntrySchema,
    },
    etag: {
      type: "string",
    },
    nextPageToken: {
      type: "string",
    },
    kind: {
      type: "string",
    },
  },
};

export const createCalendarOutputSchema = buildEnvelopeSchema(calendarSchema);

export const getCalendarOutputSchema = buildEnvelopeSchema(calendarSchema);

export const listCalendarOutputSchema = buildEnvelopeSchema(calendarListSchema);

export const deleteCalendarOutputSchema = emptyBodyEnvelopeSchema;

export const deleteCalendarPermanentlyOutputSchema = deleteResultSchema;
