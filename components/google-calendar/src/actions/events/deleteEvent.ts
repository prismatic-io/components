import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { deleteEventExamplePayload } from "../../examplePayloads";
import { deleteEventInputs } from "../../inputs";
import { deleteEventOutputSchema } from "../../outputSchemas";
import { formatResponse } from "../../utils";

export const deleteEvent = action({
  display: {
    label: "Delete Event",
    description: "Delete an event by ID",
  },
  perform: async (_context, params) => {
    const response = await createClient({
      connection: params.connection,
    }).events.delete({
      calendarId: params.calendarId,
      eventId: params.eventId,
      sendUpdates: params.sendUpdates || undefined,
    });
    return {
      data: formatResponse(response),
    };
  },
  inputs: deleteEventInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: deleteEventOutputSchema,
  }),
  examplePayload: deleteEventExamplePayload,
  performSafety: "notAllowed",
  examplePerform: async () => deleteEventExamplePayload,
});
