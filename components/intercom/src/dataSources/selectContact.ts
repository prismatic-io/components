import { dataSource, type Element } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { selectContactExamplePayload } from "../examplePayloads/contacts";
import { selectContactInputs } from "../inputs";
import type { Contact } from "../types";
import { paginateRecords } from "../util";

export const selectContact = dataSource({
  display: {
    label: "Select Contact",
    description: "A picklist of Intercom contacts.",
  },
  dataSourceType: "picklist",
  inputs: selectContactInputs,
  perform: async (_context, { connection }) => {
    const client = createClient(connection, false);
    const { data: contacts } = await paginateRecords<Contact>(
      client,
      {
        order: "asc",
      },
      true,
      "/contacts",
    );

    const result = contacts.map(({ id, name, email }): Element => {
      return {
        label: name || email || id,
        key: id,
      };
    });

    return {
      result,
    };
  },
  examplePayload: selectContactExamplePayload,
});
