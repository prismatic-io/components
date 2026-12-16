import { dataSource, type Element, util } from "@prismatic-io/spectral";
import type { pubsub_v1 } from "googleapis";
import { createClient } from "../client";
import { topicsExamplePayload } from "../examplePayloads";
import { topicsInputs } from "../inputs";
import { paginateAll, sortByName } from "../util";

export const topics = dataSource({
  display: {
    label: "Fetch Topics",
    description: "Fetch an array of topics.",
  },
  inputs: topicsInputs,
  perform: async (_context, { connection, projectId }) => {
    const client = createClient(connection);
    const data = (await paginateAll(
      (params) => client.projects.topics.list(params),
      {
        project: `projects/${projectId}`,
      },
      "topics",
      true,
    )) as pubsub_v1.Schema$ListTopicsResponse;
    if (data.topics) {
      const result = data.topics.sort(sortByName).map<Element>((topic) => {
        const name = util.types.toString(topic.name);
        return { label: name, key: name };
      });
      return { result };
    }
    return { result: [] };
  },
  dataSourceType: "picklist",
  examplePayload: topicsExamplePayload,
});
