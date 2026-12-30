import {
  buildEnvelopeSchema,
  emptyBodyEnvelopeSchema,
  eventReminderSchema,
} from "./common";

const eventAttachmentSchema = {
  type: "object" as const,
  properties: {
    mimeType: {
      type: "string",
    },
    fileId: {
      type: "string",
    },
    title: {
      type: "string",
    },
    fileUrl: {
      type: "string",
    },
    iconLink: {
      type: "string",
    },
  },
};

const eventWorkingLocationPropertiesSchema = {
  type: "object" as const,
  properties: {
    homeOffice: {},
    type: {
      type: "string",
    },
    customLocation: {
      type: "object",
      properties: {
        label: {
          type: "string",
        },
      },
    },
    officeLocation: {
      type: "object",
      properties: {
        buildingId: {
          type: "string",
        },
        deskId: {
          type: "string",
        },
        floorSectionId: {
          type: "string",
        },
        label: {
          type: "string",
        },
        floorId: {
          type: "string",
        },
      },
    },
  },
};

const eventDateTimeSchema = {
  type: "object" as const,
  properties: {
    dateTime: {
      type: "string",
    },
    date: {
      type: "string",
    },
    timeZone: {
      type: "string",
    },
  },
};

const eventOutOfOfficePropertiesSchema = {
  type: "object" as const,
  properties: {
    autoDeclineMode: {
      type: "string",
    },
    declineMessage: {
      type: "string",
    },
  },
};

const eventFocusTimePropertiesSchema = {
  type: "object" as const,
  properties: {
    autoDeclineMode: {
      type: "string",
    },
    chatStatus: {
      type: "string",
    },
    declineMessage: {
      type: "string",
    },
  },
};

const eventAttendeeSchema = {
  type: "object" as const,
  properties: {
    responseStatus: {
      type: "string",
    },
    additionalGuests: {
      type: "integer",
    },
    organizer: {
      type: "boolean",
    },
    optional: {
      type: "boolean",
    },
    email: {
      type: "string",
    },
    displayName: {
      type: "string",
    },
    comment: {
      type: "string",
    },
    id: {
      type: "string",
    },
    resource: {
      type: "boolean",
    },
    self: {
      type: "boolean",
    },
    asyncOperation: {
      type: "string",
    },
  },
};

const conferenceParametersAddOnParametersSchema = {
  type: "object" as const,
  properties: {
    parameters: {
      type: "object",
      additionalProperties: {
        type: "string",
      },
    },
  },
};

const conferenceParametersSchema = {
  type: "object" as const,
  properties: {
    addOnParameters: conferenceParametersAddOnParametersSchema,
  },
};

const conferenceSolutionKeySchema = {
  type: "object" as const,
  properties: {
    type: {
      type: "string",
    },
  },
};

const conferenceSolutionSchema = {
  type: "object" as const,
  properties: {
    iconUri: {
      type: "string",
    },
    key: conferenceSolutionKeySchema,
    name: {
      type: "string",
    },
  },
};

const conferenceRequestStatusSchema = {
  type: "object" as const,
  properties: {
    statusCode: {
      type: "string",
    },
  },
};

const createConferenceRequestSchema = {
  type: "object" as const,
  properties: {
    requestId: {
      type: "string",
    },
    status: conferenceRequestStatusSchema,
    conferenceSolutionKey: conferenceSolutionKeySchema,
  },
};

const entryPointSchema = {
  type: "object" as const,
  properties: {
    entryPointType: {
      type: "string",
    },
    regionCode: {
      type: "string",
    },
    password: {
      type: "string",
    },
    meetingCode: {
      type: "string",
    },
    uri: {
      type: "string",
    },
    entryPointFeatures: {
      type: "array",
      items: {
        type: "string",
      },
    },
    label: {
      type: "string",
    },
    passcode: {
      type: "string",
    },
    pin: {
      type: "string",
    },
    accessCode: {
      type: "string",
    },
  },
};

const conferenceDataSchema = {
  type: "object" as const,
  properties: {
    parameters: conferenceParametersSchema,
    conferenceSolution: conferenceSolutionSchema,
    signature: {
      type: "string",
    },
    createRequest: createConferenceRequestSchema,
    entryPoints: {
      type: "array",
      items: entryPointSchema,
    },
    notes: {
      type: "string",
    },
    conferenceId: {
      type: "string",
    },
  },
};

const eventBirthdayPropertiesSchema = {
  type: "object" as const,
  properties: {
    customTypeName: {
      type: "string",
    },
    contact: {
      type: "string",
    },
    type: {
      type: "string",
    },
  },
};

export const eventSchema = {
  type: "object" as const,
  properties: {
    hangoutLink: {
      type: "string",
    },
    colorId: {
      type: "string",
    },
    htmlLink: {
      type: "string",
    },
    attachments: {
      type: "array",
      items: eventAttachmentSchema,
    },
    location: {
      type: "string",
    },
    transparency: {
      type: "string",
    },
    anyoneCanAddSelf: {
      type: "boolean",
    },
    source: {
      type: "object",
      properties: {
        title: {
          type: "string",
        },
        url: {
          type: "string",
        },
      },
    },
    created: {
      type: "string",
    },
    recurrence: {
      type: "array",
      items: {
        type: "string",
      },
    },
    eventLabelId: {
      type: "string",
    },
    iCalUID: {
      type: "string",
    },
    reminders: {
      type: "object",
      properties: {
        overrides: {
          type: "array",
          items: eventReminderSchema,
        },
        useDefault: {
          type: "boolean",
        },
      },
    },
    gadget: {
      type: "object",
      properties: {
        width: {
          type: "integer",
        },
        iconLink: {
          type: "string",
        },
        height: {
          type: "integer",
        },
        type: {
          type: "string",
        },
        display: {
          type: "string",
        },
        preferences: {
          type: "object",
          additionalProperties: {
            type: "string",
          },
        },
        link: {
          type: "string",
        },
        title: {
          type: "string",
        },
      },
    },
    workingLocationProperties: eventWorkingLocationPropertiesSchema,
    description: {
      type: "string",
    },
    locked: {
      type: "boolean",
    },
    extendedProperties: {
      type: "object",
      properties: {
        private: {
          type: "object",
          additionalProperties: {
            type: "string",
          },
        },
        shared: {
          type: "object",
          additionalProperties: {
            type: "string",
          },
        },
      },
    },
    id: {
      type: "string",
    },
    eventType: {
      type: "string",
    },
    privateCopy: {
      type: "boolean",
    },
    originalStartTime: eventDateTimeSchema,
    sequence: {
      type: "integer",
    },
    outOfOfficeProperties: eventOutOfOfficePropertiesSchema,
    end: eventDateTimeSchema,
    updated: {
      type: "string",
    },
    etag: {
      type: "string",
    },
    focusTimeProperties: eventFocusTimePropertiesSchema,
    attendees: {
      type: "array",
      items: eventAttendeeSchema,
    },
    summary: {
      type: "string",
    },
    visibility: {
      type: "string",
    },
    guestsCanSeeOtherGuests: {
      type: "boolean",
    },
    kind: {
      type: "string",
    },
    conferenceData: conferenceDataSchema,
    endTimeUnspecified: {
      type: "boolean",
    },
    birthdayProperties: eventBirthdayPropertiesSchema,
    guestsCanModify: {
      type: "boolean",
    },
    organizer: {
      type: "object",
      properties: {
        self: {
          type: "boolean",
        },
        displayName: {
          type: "string",
        },
        id: {
          type: "string",
        },
        email: {
          type: "string",
        },
      },
    },
    creator: {
      type: "object",
      properties: {
        self: {
          type: "boolean",
        },
        id: {
          type: "string",
        },
        email: {
          type: "string",
        },
        displayName: {
          type: "string",
        },
      },
    },
    guestsCanInviteOthers: {
      type: "boolean",
    },
    start: eventDateTimeSchema,
    status: {
      type: "string",
    },
    recurringEventId: {
      type: "string",
    },
    attendeesOmitted: {
      type: "boolean",
    },
  },
};

export const eventsSchema = {
  type: "object" as const,
  properties: {
    accessRole: {
      type: "string",
    },
    updated: {
      type: "string",
    },
    kind: {
      type: "string",
    },
    etag: {
      type: "string",
    },
    nextSyncToken: {
      type: "string",
    },
    items: {
      type: "array",
      items: eventSchema,
    },
    timeZone: {
      type: "string",
    },
    defaultReminders: {
      type: "array",
      items: eventReminderSchema,
    },
    nextPageToken: {
      type: "string",
    },
    summary: {
      type: "string",
    },
    description: {
      type: "string",
    },
  },
};

export const createEventOutputSchema = buildEnvelopeSchema(eventSchema);

export const getEventOutputSchema = buildEnvelopeSchema(eventSchema);

export const updateEventOutputSchema = buildEnvelopeSchema(eventSchema);

export const listEventsOutputSchema = buildEnvelopeSchema(eventsSchema);

export const deleteEventOutputSchema = emptyBodyEnvelopeSchema;
