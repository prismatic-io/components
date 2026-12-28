import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { searchContactsExamplePayload } from "../../examplePayloads/contacts";
import { searchContactsInputs } from "../../inputs";
import { searchContactsOutputSchema } from "../../outputSchemas";

export const searchContacts = action({
  display: {
    label: "Search Contacts",
    description: "Search through all Contacts.",
  },
  inputs: searchContactsInputs,
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, role, name, email, startingAfter, jsonQuery },
  ) => {
    const values = [];
    if (role) {
      values.push({ field: "role", operator: "=", value: role });
    }
    if (name) {
      values.push({ field: "name", operator: "=", value: name });
    }
    if (email) {
      values.push({ field: "email", operator: "=", value: email });
    }

    const pagination = startingAfter
      ? { starting_after: startingAfter }
      : undefined;

    const client = createClient(connection, context.debug.enabled);
    const { data } = await client.post("/contacts/search", {
      query: jsonQuery ? jsonQuery : { operator: "AND", value: values },
      pagination,
    });
    return { data };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: searchContactsOutputSchema,
  }),
  examplePerform: async () => searchContactsExamplePayload,
  examplePayload: searchContactsExamplePayload,
});
