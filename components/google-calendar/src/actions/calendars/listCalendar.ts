import { action, outputSchema } from "@prismatic-io/spectral";
import { listCalendarExamplePayload } from "../../examplePayloads";
import { listAllCalendars } from "../../helpers/listAllCalendars";
import { listCalendarInputs } from "../../inputs";
import { listCalendarOutputSchema } from "../../outputSchemas";
import { formatResponse } from "../../utils";

export const listCalendar = action({
  display: {
    label: "List Calendars",
    description: "List all calendars",
  },
  perform: async (_context, params) => {
    const response = await listAllCalendars(params);
    return {
      data: formatResponse(response),
    };
  },
  inputs: listCalendarInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listCalendarOutputSchema,
  }),
  examplePayload: listCalendarExamplePayload,
  performSafety: "notAllowed",
  examplePerform: async () => listCalendarExamplePayload,
});
