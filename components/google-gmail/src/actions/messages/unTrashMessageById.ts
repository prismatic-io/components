import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { unTrashMessageByIdInputs } from "../../inputs";
import { unTrashMessageByIdExamplePayload } from "../../examplePayloads";
import { unTrashMessageByIdOutputSchema } from "../../outputSchemas";

export const unTrashMessageById = action({
  display: {
    label: "Untrash Message",
    description: "Remove a message from the trash.",
  },
  inputs: unTrashMessageByIdInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: unTrashMessageByIdOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection);
    const { data } = await client.users.messages.untrash({
      userId: params.userId,
      id: params.messageId,
    });
    return { data };
  },
  examplePerform: async () => unTrashMessageByIdExamplePayload,
  examplePayload: unTrashMessageByIdExamplePayload,
});
