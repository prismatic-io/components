import { action, outputSchema } from "@prismatic-io/spectral";
import { listCampaignsOutputSchema } from "../../outputSchemas";
import { listCampaignsExamplePayload } from "../../examplePayloads";
import { createClient } from "../../client";
import { listCampaignsInputs } from "../../inputs";
import { paginatedRequest } from "../../utils/pagination";

export const listCampaigns = action({
  display: {
    label: "List Campaigns",
    description: "Get all campaigns in an account",
  },
  examplePayload: listCampaignsExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listCampaignsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    return paginatedRequest({
      client,
      endpoint: "/campaigns",
      dataKey: "campaigns",
      fetchAll: params.fetchAll,
      count: params.pagination?.count,
      offset: params.pagination?.offset,
    });
  },
  examplePerform: async () => listCampaignsExamplePayload,
  inputs: listCampaignsInputs,
});

export default listCampaigns;
