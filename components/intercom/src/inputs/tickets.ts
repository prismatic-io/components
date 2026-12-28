import { input, util } from "@prismatic-io/spectral";
import { cleanObject } from "../util";
import { companyId, connectionInput, idInput } from "./common";

const ticketAttributes = input({
  label: "Ticket Attributes",
  language: "json",
  type: "code",
  comments:
    "The attributes set on the ticket. When setting the default title and description attributes, the attribute keys that should be used are _default_title_ and _default_description_",
  placeholder: "Enter ticket attributes",
  required: false,
  example: JSON.stringify(
    {
      _default_title_: "example",
      _default_description_: "there is a problem",
    },
    null,
    2,
  ),
  clean: cleanObject,
});

const ticketTypeId = input({
  label: "Ticket Type ID",
  type: "string",
  comments: "The unique identifier for the ticket type to create.",
  example: "147",
  placeholder: "Enter ticket type ID",
  required: true,
  dataSource: "selectTicketType",
  clean: util.types.toString,
});

const contactId = input({
  label: "Contact ID",
  type: "string",
  comments: "The unique identifier for the contact the ticket is created for.",
  example: "6657af026abd0167d9419def",
  placeholder: "Enter contact ID",
  required: true,
  dataSource: "selectContact",
  clean: util.types.toString,
});

export const createTicketInputs = {
  connection: connectionInput,
  ticketTypeId,
  contactId,
  companyId,
  ticketAttributes,
};

export const getTicketInputs = {
  connection: connectionInput,
  ticketId: {
    ...idInput,
    label: "Ticket ID",
    comments: "ID of the ticket to retrieve.",
    required: true,
    example: "5ba682d23d7cf92bef87bfd4",
    placeholder: "Enter ticket ID",
    dataSource: "selectTicket",
    clean: util.types.toString,
  },
};

export const listTicketTypesInputs = {
  connection: connectionInput,
};
