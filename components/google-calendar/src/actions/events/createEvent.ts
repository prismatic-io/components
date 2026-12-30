import type { calendar_v3 } from "@googleapis/calendar";
import { action, outputSchema, util } from "@prismatic-io/spectral";
import { v4 as uuidv4 } from "uuid";
import { createClient } from "../../client";
import { createEventExamplePayload } from "../../examplePayloads";
import { createEventInputs } from "../../inputs";
import { createEventOutputSchema } from "../../outputSchemas";
import { formatResponse } from "../../utils";

export const createEvent = action({
  display: {
    label: "Create Event",
    description: "Create a new event in a given calendar",
  },
  perform: async (_context, params) => {
    const overrides: calendar_v3.Schema$EventReminder[] | undefined =
      !params.useDefaultReminder && params.remindMethod && params.remindMinutes
        ? [
            {
              method: params.remindMethod,
              minutes: util.types.toInt(params.remindMinutes),
            },
          ]
        : undefined;
    const conferenceData: calendar_v3.Schema$ConferenceData | undefined =
      params.addConferenceEvent
        ? {
            createRequest: {
              requestId: uuidv4(),
              conferenceSolutionKey: {
                type: "hangoutsMeet",
              },
            },
          }
        : undefined;

    const response = await createClient({
      connection: params.connection,
    }).events.insert({
      calendarId: params.calendarId,
      conferenceDataVersion: params.addConferenceEvent ? 1 : undefined,
      requestBody: {
        conferenceData,
        summary: params.summary,
        location: params.eventLocation,
        description: params.description,
        start: {
          dateTime: params.startTime,
          timeZone: params.timeZone,
        },
        end: {
          dateTime: params.endTime,
          timeZone: params.timeZone,
        },
        attendees: params.attendees,
        reminders: {
          overrides,
          useDefault: params.useDefaultReminder,
        },
      },
      sendUpdates: params.sendUpdates || undefined,
    });
    return {
      data: formatResponse(response),
    };
  },
  inputs: createEventInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createEventOutputSchema,
  }),
  examplePayload: createEventExamplePayload,
  performSafety: "notAllowed",
  examplePerform: async (_context, params) => ({
    data: {
      ...createEventExamplePayload.data,
      data: {
        ...createEventExamplePayload.data.data,
        summary: params.summary,
        location: params.eventLocation,
        description: params.description,
        start: {
          dateTime: params.startTime,
          timeZone: params.timeZone,
        },
        end: {
          dateTime: params.endTime,
          timeZone: params.timeZone,
        },
      },
    },
  }),
});
