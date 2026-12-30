import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getMessageByIdInputs } from "../../inputs";
import { parseMessage } from "../../helpers/parseMessage";
import { getMessageByIdExamplePayload } from "../../examplePayloads";
import { getMessageByIdOutputSchema } from "../../outputSchemas";

export const getMessageById = action({
  display: {
    label: "Get Message",
    description: "Get a message by ID.",
  },
  inputs: getMessageByIdInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getMessageByIdOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, params) => {
    const client = await createClient(params.connection);
    const {
      data: { id, threadId, labelIds, snippet, raw },
    } = await client.users.messages.get({
      userId: params.userId,
      id: params.messageId,
      format: "raw",
    });

    const message = await parseMessage(raw);

    const ret = {
      id,
      threadId,
      labelIds,
      message,
    };

    return { data: ret };
  },
  examplePayload: getMessageByIdExamplePayload,
});
