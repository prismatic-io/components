import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { queryJobExamplePayload } from "../../examplePayloads";
import { queryJobInputs } from "../../inputs";
import { queryJobOutputSchema } from "../../outputSchemas";

export const queryJob = action({
  display: {
    description:
      "Runs a BigQuery SQL query synchronously and returns query results if the query completes within a specified timeout.",
    label: "Query Job",
  },
  examplePayload: queryJobExamplePayload,
  inputs: queryJobInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: queryJobOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    _context,
    { connectionInput, projectId, query, maxResults, additionalFields = {} },
  ) => {
    const client = createClient(connectionInput);
    const { data } = await client.jobs.query({
      projectId: projectId || undefined,
      requestBody: {
        kind: additionalFields.kind || undefined,
        query: query || undefined,
        maxResults: maxResults || undefined,
        defaultDataset: additionalFields.defaultDataset || undefined,
        timeoutMs: additionalFields.timeoutMs || undefined,
        dryRun: additionalFields.dryRun,
        useQueryCache: additionalFields.useQueryCache,
        useLegacySql: additionalFields.useLegacySql,
        parameterMode: additionalFields.parameterMode || undefined,
        queryParameters: additionalFields.queryParameters || undefined,
        location: additionalFields.location || undefined,
        connectionProperties:
          additionalFields.connectionProperties || undefined,
        labels: additionalFields.labels || undefined,
        maximumBytesBilled: additionalFields.maximumBytesBilled || undefined,
        requestId: additionalFields.requestId || undefined,
        createSession: additionalFields.createSession,
      },
    });
    return { data } as typeof queryJobExamplePayload;
  },
  examplePerform: async () => queryJobExamplePayload,
});
