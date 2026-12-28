import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { createTicketExamplePayload } from "../../examplePayloads/tickets";
import { createTicketInputs } from "../../inputs";
import { createTicketOutputSchema } from "../../outputSchemas";

export const createTicket = action({
  display: {
    label: "Create Ticket",
    description: "Create a new Ticket.",
  },
  inputs: createTicketInputs,
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, companyId, contactId, ticketAttributes, ticketTypeId },
  ) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.post("/tickets", {
      ticket_type_id: ticketTypeId,
      contacts: [{ id: contactId }],
      company_id: companyId,
      ticket_attributes: ticketAttributes,
    });
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createTicketOutputSchema,
  }),
  examplePerform: async () => createTicketExamplePayload,
  examplePayload: createTicketExamplePayload,
});
