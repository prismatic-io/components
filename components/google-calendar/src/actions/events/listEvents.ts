import { action, outputSchema } from "@prismatic-io/spectral";
import { listEventsExamplePayload } from "../../examplePayloads";
import { listAllEvents } from "../../helpers/listAllEvents";
import { listEventsInputs } from "../../inputs";
import { listEventsOutputSchema } from "../../outputSchemas";
import { formatResponse } from "../../utils";

export const listEvents = action({
  display: {
    label: "List Events",
    description: "List all events in a given calendar",
  },
  perform: async (_context, params) => {
    const response = await listAllEvents(params);

    return {
      data: formatResponse(response),
    };
  },
  inputs: listEventsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listEventsOutputSchema,
  }),
  examplePayload: listEventsExamplePayload,
  performSafety: "notAllowed",
  examplePerform: async () => listEventsExamplePayload,
});
