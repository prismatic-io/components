import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getEventHistoryInputs } from "../../inputs";
import { listAllHistory } from "../../util";
import { getEventHistoryExamplePayload } from "../../examplePayloads";
import { getEventHistoryOutputSchema } from "../../outputSchemas";

export const getEventHistory = action({
  display: {
    label: "Get Event History",
    description:
      "Fetch events that have occurred in the mailbox since the specified startHistoryId.",
  },
  inputs: getEventHistoryInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getEventHistoryOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection);

    const data = await listAllHistory(
      client,
      {
        userId: params.userId,
        startHistoryId: params.historyId,
        pageToken: params.pageToken,
        maxResults: params.maxResults,
      },
      params.fetchAll,
    );
    return { data };
  },
  examplePerform: async () => getEventHistoryExamplePayload,
  examplePayload: getEventHistoryExamplePayload,
});
