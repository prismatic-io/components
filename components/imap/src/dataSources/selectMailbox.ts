import { dataSource } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { selectMailboxExamplePayload } from "../examplePayloads";
import { selectMailboxInputs } from "../inputs";

export const selectMailbox = dataSource({
  display: {
    label: "List Mailboxes",
    description:
      "Returns a picklist of available mailboxes that users can choose from.",
  },
  dataSourceType: "picklist",
  perform: async (_context, params) => {
    const client = createClient(params.connection, false);
    await client.connect();
    try {
      const data = await client.list();
      return {
        result: data.map((mailbox) => ({
          key: mailbox.path,
          label: mailbox.name,
        })),
      };
    } finally {
      client.close();
    }
  },
  examplePayload: selectMailboxExamplePayload,
  inputs: selectMailboxInputs,
});
