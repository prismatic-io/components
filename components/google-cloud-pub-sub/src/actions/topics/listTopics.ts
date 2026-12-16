import { action, outputSchema } from "@prismatic-io/spectral";
import type { pubsub_v1 } from "googleapis";
import { createClient } from "../../client";
import { listTopicsExamplePayload } from "../../examplePayloads";
import { listTopicsInputs } from "../../inputs";
import { listTopicsOutputSchema } from "../../outputSchemas";
import { paginateAll } from "../../util";

export const listTopics = action({
  display: {
    label: "List Topics",
    description: "Lists matching topics.",
  },
  inputs: listTopicsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listTopicsOutputSchema,
  }),
  examplePayload: listTopicsExamplePayload,
  performSafety: "notAllowed",
  perform: async (_context, { connectionInput, projectId, pagination = {}, fetchAll }) => {
    const client = createClient(connectionInput);
    const data = (await paginateAll(
      (params) => client.projects.topics.list(params),
      {
        project: `projects/${projectId}`,
        pageToken: pagination.pageToken || undefined,
        pageSize: pagination.pageSize || undefined,
      },
      "topics",
      fetchAll,
    )) as pubsub_v1.Schema$ListTopicsResponse;
    return {
      data,
    };
  },
  examplePerform: async () => listTopicsExamplePayload,
});
