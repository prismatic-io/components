import { dataSource } from "@prismatic-io/spectral";
import { getMsBusinessCentralClient } from "../client";
import { selectSubscriptionExamplePayload } from "../examplePayloads";
import { selectSubscriptionInputs } from "../inputs/dataSources";
import type { ApiSubscription, ListSubscriptionsResponse } from "../types";
import { toSortedPicklist } from "../utils";

export const selectSubscription = dataSource({
  display: {
    label: "Select Subscription",
    description: "A picklist of subscriptions in the Business Central organization.",
  },
  inputs: selectSubscriptionInputs,
  perform: async (context, { connection }) => {
    const client = getMsBusinessCentralClient(connection, context, false);
    const { data } = await client.get<ListSubscriptionsResponse<ApiSubscription>>("/subscriptions");

    return {
      result: toSortedPicklist(data.value, (sub) => ({
        key: sub.subscriptionId,
        label: sub.resource,
      })),
    };
  },
  dataSourceType: "picklist",
  examplePayload: selectSubscriptionExamplePayload,
});
