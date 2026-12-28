import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getTicketExamplePayload } from "../../examplePayloads/tickets";
import { getTicketInputs } from "../../inputs";
import { getTicketOutputSchema } from "../../outputSchemas";

export const getTicket = action({
  display: {
    label: "Retrieve Ticket",
    description: "Retrieve a ticket by ID.",
  },
  inputs: getTicketInputs,
  performSafety: "safe",
  perform: async (context, { connection, ticketId }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.get(
      `/tickets/${encodeURIComponent(ticketId)}`,
    );
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getTicketOutputSchema,
  }),
  examplePayload: getTicketExamplePayload,
});
