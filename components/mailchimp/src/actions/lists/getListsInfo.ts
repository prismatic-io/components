import { action, outputSchema } from "@prismatic-io/spectral";
import { getListsInfoOutputSchema } from "../../outputSchemas";
import { getListsInfoExamplePayload } from "../../examplePayloads";
import { createClient } from "../../client";
import { getListsInfoInputs } from "../../inputs";
import { paginatedRequest } from "../../utils/pagination";

export const getListsInfo = action({
  display: {
    label: "Get Lists Info",
    description: "Get information about all lists in the account",
  },
  examplePayload: getListsInfoExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getListsInfoOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    return paginatedRequest({
      client,
      endpoint: "/lists",
      dataKey: "lists",
      fetchAll: params.fetchAll,
      count: params.pagination?.count,
      offset: params.pagination?.offset,
    });
  },
  examplePerform: async () => getListsInfoExamplePayload,
  inputs: getListsInfoInputs,
});

export default getListsInfo;
