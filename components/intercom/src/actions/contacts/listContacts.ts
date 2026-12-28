import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listContactsExamplePayload } from "../../examplePayloads/contacts";
import { listContactsInputs } from "../../inputs";
import { listContactsOutputSchema } from "../../outputSchemas";
import type { Contact } from "../../types";
import { paginateRecords } from "../../util";

export const listContacts = action({
  display: {
    label: "List Contacts",
    description: "Page through all Contacts.",
  },
  inputs: listContactsInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, order, pagination, fetchAll }) => {
    const client = createClient(connection, context.debug.enabled);

    const data = await paginateRecords<Contact>(
      client,
      {
        order,
        page: pagination?.page,
        per_page: pagination?.perPage,
        starting_after: pagination?.startingAfter,
      },
      fetchAll,
      "/contacts",
    );
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listContactsOutputSchema,
  }),
  examplePerform: async () => listContactsExamplePayload,
  examplePayload: listContactsExamplePayload,
});
