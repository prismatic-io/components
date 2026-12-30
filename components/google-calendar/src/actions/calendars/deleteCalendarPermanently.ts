import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { CALENDAR_DELETED_MESSAGE } from "../../constants";
import { deleteCalendarPermanentlyExamplePayload } from "../../examplePayloads";
import { deleteCalendarPermanentlyInputs } from "../../inputs";
import { deleteCalendarPermanentlyOutputSchema } from "../../outputSchemas";

export const deleteCalendarPermanently = action({
  display: {
    label: "Delete Calendar Permanently",
    description: "Permanently delete a secondary calendar and its events.",
  },
  perform: async (_context, { connection, calendarId }) => {
    await createClient({ connection }).calendars.delete({ calendarId });
    return {
      data: {
        success: true,
        id: calendarId,
        message: CALENDAR_DELETED_MESSAGE,
      },
    };
  },
  inputs: deleteCalendarPermanentlyInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteCalendarPermanentlyOutputSchema,
  }),
  examplePayload: deleteCalendarPermanentlyExamplePayload,
  performSafety: "notAllowed",
  examplePerform: async () => deleteCalendarPermanentlyExamplePayload,
});
