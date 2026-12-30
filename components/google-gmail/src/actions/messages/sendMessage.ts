import { action, outputSchema } from "@prismatic-io/spectral";
import MailComposer, { type MailComposerOptions } from "nodemailer/lib/mail-composer";
import { createClient } from "../../client";
import { sendMessageInputs } from "../../inputs";
import { sendMessageExamplePayload } from "../../examplePayloads";
import { sendMessageOutputSchema } from "../../outputSchemas";

export const sendMessage = action({
  display: {
    label: "Send Message",
    description: "Send a new message.",
  },
  inputs: sendMessageInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: sendMessageOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection);
    const options: MailComposerOptions = {
      to: params.to,
      from: params.from,
      cc: params.cc,
      bcc: params.bcc,
      subject: params.subject,
      text: params.text,
      html: params.html,
      attachments: [...params.attachments, ...params.dynamicAttachments],
      textEncoding: "base64",
    };
    const mailComposer = new MailComposer(options).compile();
    mailComposer.keepBcc = true;

    const message = await mailComposer.build();
    const rawMessage = Buffer.from(message)
      .toString("base64")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
    const { data } = await client.users.messages.send({
      userId: params.userId,
      requestBody: { raw: rawMessage },
    });
    return { data };
  },
  examplePerform: async () => sendMessageExamplePayload,
  examplePayload: sendMessageExamplePayload,
});
