import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { downloadMessageExamplePayload } from "../../examplePayloads";
import { downloadMessageInputs } from "../../inputs";
import { downloadMessageOutputSchema } from "../../outputSchemas";
import { simpleParser } from "mailparser";

export const downloadMessage = action({
  display: {
    label: "Download Message",
    description:
      "Download a message by UID and return its parsed headers, text, HTML, and attachments.",
  },
  performSafety: "safe",
  perform: async (context, params) => {
    const client = createClient(params.connection, context.debug.enabled);
    await client.connect();
    try {
      const mailbox = params.mailbox;
      await client.getMailboxLock(mailbox, { readOnly: true });

      const { content, meta } = await client.download(params.messageIndex, "", {
        uid: true,
      });
      if (!content) {
        throw new Error(
          `Message ${params.messageIndex} was not found in mailbox ${mailbox}.`,
        );
      }

      const parsed = await simpleParser(content);

      const message = {
        headers: Object.fromEntries(parsed.headers),
        attachments: parsed.attachments.map(({ contentType, content }) => ({
          file: {
            contentType,
            data: content,
          },
        })),
        attachmentsMetadata: parsed.attachments.map(
          ({ filename, size, checksum, headers, related }) => ({
            filename,
            size,
            checksum,
            headers: Object.fromEntries(headers),
            related,
          }),
        ),
        text: parsed.text,
        html: parsed.html ?? false,
      };

      return {
        data: {
          meta,
          message,
        },
      };
    } finally {
      client.close();
    }
  },
  inputs: downloadMessageInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: downloadMessageOutputSchema,
  }),
  examplePayload: downloadMessageExamplePayload,
});
