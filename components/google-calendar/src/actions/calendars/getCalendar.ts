import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getCalendarExamplePayload } from "../../examplePayloads";
import { getCalendarInputs } from "../../inputs";
import { getCalendarOutputSchema } from "../../outputSchemas";
import { formatResponse } from "../../utils";

export const getCalendar = action({
  display: {
    label: "Get Calendar",
    description: "Get the information and metadata of a calendar by Id",
  },
  perform: async (_context, params) => {
    const response = await createClient({
      connection: params.connection,
    }).calendars.get({
      calendarId: params.calendarId,
    });
    return {
      data: formatResponse(response),
    };
  },
  inputs: getCalendarInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getCalendarOutputSchema,
  }),
  examplePayload: getCalendarExamplePayload,
  performSafety: "safe",
});
