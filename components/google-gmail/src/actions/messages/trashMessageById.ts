import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { trashMessageByIdInputs } from "../../inputs";
import { trashMessageByIdExamplePayload } from "../../examplePayloads";
import { trashMessageByIdOutputSchema } from "../../outputSchemas";

export const trashMessageById = action({
  display: {
    label: "Trash Message",
    description: "Send a message to the trash.",
  },
  inputs: trashMessageByIdInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: trashMessageByIdOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection);
    const { data } = await client.users.messages.trash({
      userId: params.userId,
      id: params.messageId,
    });
    return { data };
  },
  examplePerform: async () => trashMessageByIdExamplePayload,
  examplePayload: trashMessageByIdExamplePayload,
});
