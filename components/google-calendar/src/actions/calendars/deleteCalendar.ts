import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { deleteCalendarExamplePayload } from "../../examplePayloads";
import { deleteCalendarInputs } from "../../inputs";
import { deleteCalendarOutputSchema } from "../../outputSchemas";
import { formatResponse } from "../../utils";

export const deleteCalendar = action({
  display: {
    label: "Delete Calendar",
    description:
      "Remove a subscribed calendar from the user's calendar list. A calendar the user owns cannot be removed this way; use Delete Calendar Permanently.",
  },
  perform: async (_context, params) => {
    const response = await createClient({
      connection: params.connection,
    }).calendarList.delete({
      calendarId: params.calendarId,
    });
    return {
      data: formatResponse(response),
    };
  },
  inputs: deleteCalendarInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteCalendarOutputSchema,
  }),
  examplePayload: deleteCalendarExamplePayload,
  performSafety: "notAllowed",
  examplePerform: async () => deleteCalendarExamplePayload,
});
