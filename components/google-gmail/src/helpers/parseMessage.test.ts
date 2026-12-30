import { describe, expect, it } from "vitest";
import { INBOUND_MESSAGE_EML, MAILPARSER_3_5_0_INBOUND_MESSAGE, toBase64Url } from "../testHelpers";
import { parseMessage } from "./parseMessage";

const toRaw = (headers: string[]) => toBase64Url([...headers, "", "body"].join("\r\n"));

describe("parseMessage", () => {
  it("returns the headers, attachments, text and HTML mailparser 3.5.0 returned", async () => {
    await expect(parseMessage(toBase64Url(INBOUND_MESSAGE_EML))).resolves.toEqual(
      MAILPARSER_3_5_0_INBOUND_MESSAGE,
    );
  });

  it("writes address text with unquoted display names", async () => {
    const { headers } = await parseMessage(
      toRaw([
        'From: "O\\"Brien, Pat" <pat@example.com>',
        "To: =?UTF-8?B?Sm9zw6kgR8OzbWV6?= <jose@example.com>, plain@example.com",
        "Cc: Mary <mary@example.com>",
        "Bcc: Hidden Person <hidden@example.com>",
        "Sender: Sending Person <sender@example.com>",
        'Reply-To: "Support Team" <support@example.com>',
        "Delivered-To: Delivered Person <delivered@example.com>",
        "Return-Path: Bounce Person <bounce@example.com>",
      ]),
    );

    expect(headers).toMatchObject({
      from: { text: 'O"Brien, Pat <pat@example.com>' },
      to: { text: "José Gómez <jose@example.com>, plain@example.com" },
      cc: { text: "Mary <mary@example.com>" },
      bcc: { text: "Hidden Person <hidden@example.com>" },
      sender: { text: "Sending Person <sender@example.com>" },
      "reply-to": { text: "Support Team <support@example.com>" },
      "delivered-to": { text: "Delivered Person <delivered@example.com>" },
      "return-path": { text: "Bounce Person <bounce@example.com>" },
    });
  });

  it("writes address groups as mailparser 3.5.0 wrote them", async () => {
    const { headers } = await parseMessage(
      toRaw(["To: Team: a@example.com, Bob <bob@example.com>;, undisclosed-recipients:;"]),
    );

    expect(headers.to).toMatchObject({
      text: "Team: a@example.com, Bob <bob@example.com>;, undisclosed-recipients: ;",
    });
  });

  it("formats each occurrence of a repeated address header", async () => {
    const { headers } = await parseMessage(
      toRaw(["To: First Person <first@example.com>", "To: Second Person <second@example.com>"]),
    );

    expect(headers.to).toMatchObject([
      { text: "First Person <first@example.com>" },
      { text: "Second Person <second@example.com>" },
    ]);
  });

  it("returns an empty message when Gmail returns no raw content", async () => {
    await expect(parseMessage(undefined)).resolves.toEqual({
      headers: {},
      attachments: [],
      text: undefined,
      html: false,
    });
  });
});
