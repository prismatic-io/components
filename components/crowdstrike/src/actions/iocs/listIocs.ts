import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listIocsExamplePayload } from "../../examplePayloads/iocs";
import { collectPagedByToken } from "../../utils";
import { listIocsInputs } from "../../inputs";
import { listIocsOutputSchema } from "../../outputSchemas";
import { IOCS_COMBINED_INDICATOR_V1 } from "../../constants";

export const listIocs = action({
  display: {
    label: "List Custom Indicators",
    description:
      "Search the custom indicator of compromise list and return full records",
  },
  inputs: listIocsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listIocsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    const { resources, meta } = await collectPagedByToken(
      client,
      IOCS_COMBINED_INDICATOR_V1,
      {
        filter: params.filter,
        limit: params.pagination.limit,
        after: params.pagination.after,
        sort: params.sort,
      },
      params.fetchAll,
    );

    return { data: { resources, meta } };
  },
  examplePerform: async () => listIocsExamplePayload,
  examplePayload: listIocsExamplePayload,
});
