import { dataSource, type Element, util } from "@prismatic-io/spectral";
import type { pubsub_v1 } from "googleapis";
import { createClient } from "../client";
import { subscriptionsExamplePayload } from "../examplePayloads";
import { subscriptionsInputs } from "../inputs";
import { paginateAll, sortByName } from "../util";

export const subscriptions = dataSource({
  display: {
    label: "Fetch Subscriptions",
    description: "Fetch an array of subscriptions.",
  },
  inputs: subscriptionsInputs,
  perform: async (_context, { connection, projectId }) => {
    const client = createClient(connection);
    const data = (await paginateAll(
      (params) => client.projects.subscriptions.list(params),
      {
        project: `projects/${projectId}`,
      },
      "subscriptions",
      true,
    )) as pubsub_v1.Schema$ListSubscriptionsResponse;
    if (data.subscriptions) {
      const result = data.subscriptions.sort(sortByName).map<Element>((subscriptions) => ({
        label: `${subscriptions.name} / ${subscriptions.topic}`,
        key: util.types.toString(subscriptions.name),
      }));
      return { result };
    }
    return { result: [] };
  },
  dataSourceType: "picklist",
  examplePayload: subscriptionsExamplePayload,
});
