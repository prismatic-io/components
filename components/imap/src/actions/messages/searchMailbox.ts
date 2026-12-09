import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { READ_UNREAD_CRITERIA } from "../../constants";
import { searchMailboxExamplePayload } from "../../examplePayloads";
import { searchMailboxInputs } from "../../inputs";
import { searchMailboxOutputSchema } from "../../outputSchemas";
import type { SearchObject } from "imapflow";

export const searchMailbox = action({
  display: {
    label: "Search / List Mailbox Messages",
    description:
      "Returns the UIDs of messages in a mailbox that match the given search filters.",
  },
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const { filterOptions } = params;
    if (
      filterOptions !== undefined &&
      (typeof filterOptions !== "object" ||
        filterOptions === null ||
        Array.isArray(filterOptions))
    ) {
      throw new Error(
        'Filter Options must be a JSON object, such as {"subject": "report"}.',
      );
    }
    const client = createClient(params.connection, context.debug.enabled);

    await client.connect();
    try {
      await client.getMailboxLock(params.mailbox);

      const options: SearchObject = {
        from: params.from,
        to: params.to,
        ...filterOptions,
        ...READ_UNREAD_CRITERIA[params.readUnread],
      };

      const data = await client.search(options, { uid: true });
      if (!data) {
        throw new Error(
          `The server refused the search in mailbox "${params.mailbox}".`,
        );
      }

      return { data };
    } finally {
      client.close();
    }
  },
  examplePerform: async () => searchMailboxExamplePayload,
  inputs: searchMailboxInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: searchMailboxOutputSchema,
  }),
  examplePayload: searchMailboxExamplePayload,
});
