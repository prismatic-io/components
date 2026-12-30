import { util } from "@prismatic-io/spectral";
import { type AddressObject, type EmailAddress, simpleParser } from "mailparser";
import { ADDRESS_HEADER_KEYS } from "../constants";

const formatAddressesText = (addresses: EmailAddress[]): string =>
  addresses
    .map((address) => {
      const groupSeparator = address.group ? ": " : "";
      const name = address.name ? `${address.name}${groupSeparator}` : "";
      const bracketedEmail = address.name ? ` <${address.address}>` : address.address;
      const email = address.address ? bracketedEmail : "";
      const group = address.group ? `${formatAddressesText(address.group)};` : "";
      return `${name}${email}${group}`;
    })
    .join(", ");

const isAddressObject = (value: unknown): value is AddressObject =>
  value instanceof Object && "value" in value && "text" in value;

export const parseMessage = async (raw: string | null | undefined) => {
  const parsed = await simpleParser(Buffer.from(util.types.toString(raw), "base64"));

  for (const key of ADDRESS_HEADER_KEYS) {
    for (const header of [parsed.headers.get(key)].flat()) {
      if (isAddressObject(header)) {
        header.text = formatAddressesText(header.value);
      }
    }
  }

  return {
    headers: Object.fromEntries(parsed.headers),
    attachments: parsed.attachments.map((attachment) => ({
      contentType: attachment.contentType,
      data: attachment.content,
    })),
    text: parsed.text,
    html: parsed.html,
  };
};
