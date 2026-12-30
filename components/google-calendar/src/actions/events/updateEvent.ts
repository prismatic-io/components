import type { calendar_v3 } from "@googleapis/calendar";
import { action, outputSchema, util } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { updateEventExamplePayload } from "../../examplePayloads";
import { updateEventInputs } from "../../inputs";
import { updateEventOutputSchema } from "../../outputSchemas";
import { formatResponse } from "../../utils";

export const updateEvent = action({
  display: {
    label: "Update Event",
    description: "Update the information and metadata of an existing event",
  },
  perform: async (_context, params) => {
    const remindMinutes = util.types.toInt(params.remindMinutes);
    const overrides: calendar_v3.Schema$EventReminder[] | undefined =
      !params.useDefaultReminder && params.remindMethod && remindMinutes
        ? [{ method: params.remindMethod, minutes: remindMinutes }]
        : undefined;

    const response = await createClient({
      connection: params.connection,
    }).events.update({
      calendarId: params.calendarId,
      eventId: params.eventId,
      requestBody: {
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
  inputs: updateEventInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updateEventOutputSchema,
  }),
  examplePayload: updateEventExamplePayload,
  performSafety: "notAllowed",
  examplePerform: async (_context, params) => ({
    data: {
      ...updateEventExamplePayload.data,
      data: {
        ...updateEventExamplePayload.data.data,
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
