import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listAlertsExamplePayload } from "../../examplePayloads/alerts";
import { queryThenHydrate } from "../../utils";
import { listAlertsInputs } from "../../inputs";
import { listAlertsOutputSchema } from "../../outputSchemas";
import {
  ALERTS_ENTITIES_ALERTS_V2,
  ALERTS_QUERIES_ALERTS_V2,
  ALERTS_QUERY_WINDOW,
  FALCON_ENTITIES_BODY_KEY,
} from "../../constants";

export const listAlerts = action({
  display: {
    label: "List Alerts",
    description: "Search for alerts and return their full records",
  },
  inputs: listAlertsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listAlertsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);

    const { resources, ids, meta } = await queryThenHydrate(
      client,
      ALERTS_QUERIES_ALERTS_V2,
      ALERTS_ENTITIES_ALERTS_V2,
      {
        filter: params.filter,
        q: params.query,
        limit: params.pagination.limit,
        offset: params.pagination.offset,
        sort: params.sort,
        include_hidden: params.includeHidden,
      },
      params.fetchAll,
      FALCON_ENTITIES_BODY_KEY.COMPOSITE_IDS,
      ALERTS_QUERY_WINDOW,
    );

    return { data: { resources, ids, meta } };
  },
  examplePerform: async () => listAlertsExamplePayload,
  examplePayload: listAlertsExamplePayload,
});
