import { action, outputSchema } from "@prismatic-io/spectral";
import type { pubsub_v1 } from "googleapis";
import { createClient } from "../../client";
import { listSubscriptionsExamplePayload } from "../../examplePayloads";
import { listSubscriptionsInputs } from "../../inputs";
import { listSubscriptionsOutputSchema } from "../../outputSchemas";
import { paginateAll } from "../../util";

export const listSubscriptions = action({
  display: {
    label: "List Subscriptions",
    description: "Lists matching Subscriptions.",
  },
  inputs: listSubscriptionsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listSubscriptionsOutputSchema,
  }),
  examplePayload: listSubscriptionsExamplePayload,
  performSafety: "notAllowed",
  perform: async (_context, { connectionInput, projectId, pagination = {}, fetchAll }) => {
    const client = createClient(connectionInput);
    const data = (await paginateAll(
      (params) => client.projects.subscriptions.list(params),
      {
        project: `projects/${projectId}`,
        pageSize: pagination.pageSize || undefined,
        pageToken: pagination.pageToken || undefined,
      },
      "subscriptions",
      fetchAll,
    )) as pubsub_v1.Schema$ListSubscriptionsResponse;
    return {
      data,
    };
  },
  examplePerform: async () => listSubscriptionsExamplePayload,
});
