import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { createCalendarExamplePayload } from "../../examplePayloads";
import { createCalendarInputs } from "../../inputs";
import { createCalendarOutputSchema } from "../../outputSchemas";
import { formatResponse } from "../../utils";

export const createCalendar = action({
  display: {
    label: "Create Calendar",
    description: "Create a new calendar",
  },
  perform: async (_context, params) => {
    const response = await createClient({
      connection: params.googleConnection,
    }).calendars.insert({
      requestBody: {
        summary: params.summary,
        timeZone: params.timeZone,
        description: params.description,
      },
    });
    return {
      data: formatResponse(response),
    };
  },
  inputs: createCalendarInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createCalendarOutputSchema,
  }),
  examplePayload: createCalendarExamplePayload,
  performSafety: "notAllowed",
  examplePerform: async (_context, params) => ({
    data: {
      ...createCalendarExamplePayload.data,
      data: {
        ...createCalendarExamplePayload.data.data,
        summary: params.summary,
        timeZone: params.timeZone,
        description: params.description,
      },
    },
  }),
});
