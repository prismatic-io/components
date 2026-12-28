import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listTicketTypesExamplePayload } from "../../examplePayloads/tickets";
import { listTicketTypesInputs } from "../../inputs";
import { listTicketTypesOutputSchema } from "../../outputSchemas";

export const listTicketTypes = action({
  display: {
    label: "List Ticket Types",
    description: "Get a list of all ticket types for a workspace.",
  },
  inputs: listTicketTypesInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection }) => {
    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.get("/ticket_types");
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listTicketTypesOutputSchema,
  }),
  examplePerform: async () => listTicketTypesExamplePayload,
  examplePayload: listTicketTypesExamplePayload,
});
