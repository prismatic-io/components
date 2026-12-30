import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listMessagesInputs } from "../../inputs";
import { listAllMessages } from "../../util";
import { listMessagesOutputSchema } from "../../outputSchemas";
import { listMessagesExamplePayload } from "../../examplePayloads";

export const listMessages = action({
  display: {
    label: "List Messages",
    description: "Get a list of messages.",
  },
  inputs: listMessagesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listMessagesOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, query: q, pageToken, userId, labelIds, maxResults, fetchAll, addMetadata },
  ) => {
    const client = await createClient(connection);

    const data = await listAllMessages(
      client,
      {
        q,
        pageToken,
        userId,
        labelIds,
        maxResults,
      },
      fetchAll,
      addMetadata,
    );
    return { data };
  },
  examplePerform: async () => listMessagesExamplePayload,
  examplePayload: listMessagesExamplePayload,
});
