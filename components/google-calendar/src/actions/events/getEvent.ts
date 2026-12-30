import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getEventExamplePayload } from "../../examplePayloads";
import { getEventInputs } from "../../inputs";
import { getEventOutputSchema } from "../../outputSchemas";
import { formatResponse } from "../../utils";

export const getEvent = action({
  display: {
    label: "Get Event",
    description: "Get the information and metadata of an event by Id",
  },
  perform: async (_context, params) => {
    const response = await createClient({
      connection: params.connection,
    }).events.get({
      calendarId: params.calendarId,
      eventId: params.eventId,
    });
    return {
      data: formatResponse(response),
    };
  },
  inputs: getEventInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getEventOutputSchema,
  }),
  examplePayload: getEventExamplePayload,
  performSafety: "safe",
});
