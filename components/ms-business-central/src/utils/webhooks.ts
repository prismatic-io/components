import type { HttpClient } from "@prismatic-io/spectral/http";
import type { ApiSubscription, ListSubscriptionsResponse, SubscriptionRecord } from "../types";
import { odataLiteral } from "./odata";

const swapEtagInObject = (data: Record<string, unknown>): Record<string, unknown> => {
  if (data["@odata.etag"]) {
    data.etag = data["@odata.etag"];
    delete data["@odata.etag"];
  }
  return data;
};

export const listSubscriptionsFn = async (
  client: HttpClient,
  instanceWebhooks: Set<string>,
  showInstanceWebhooks: boolean,
): Promise<ListSubscriptionsResponse> => {
  const { data } = await client.get<ListSubscriptionsResponse<ApiSubscription>>("/subscriptions");

  if (showInstanceWebhooks && instanceWebhooks.size > 0) {
    const instanceSubscriptions = data.value.filter(({ notificationUrl }) =>
      instanceWebhooks.has(notificationUrl),
    );
    return {
      ...data,
      value: instanceSubscriptions.map(swapEtagInObject) as SubscriptionRecord[],
    };
  }
  return {
    ...data,
    value: data.value.map(swapEtagInObject) as SubscriptionRecord[],
  };
};

export const createSubscriptionFn = async (
  client: HttpClient,
  notificationUrl: string,
  resource: string,
): Promise<SubscriptionRecord> => {
  const { data } = await client.post("/subscriptions", {
    resource,
    notificationUrl,
  });
  swapEtagInObject(data);
  return data;
};

const selectInstanceSubscriptions = (
  subscriptions: SubscriptionRecord[],
  instanceWebhooks: Set<string>,
  subscriptionResource?: string,
): SubscriptionRecord[] =>
  subscriptions.filter(
    ({ notificationUrl, resource }) =>
      instanceWebhooks.has(notificationUrl) &&
      (!subscriptionResource || subscriptionResource.includes(resource)),
  );

export const renewSubscriptionsFn = async (
  client: HttpClient,
  notificationUrl: string,
  subscriptionResource: string,
): Promise<SubscriptionRecord[]> => {
  const instanceWebhooks = new Set([notificationUrl]);
  const subscriptions = await listSubscriptionsFn(client, instanceWebhooks, true);
  const subscriptionsToRenew = selectInstanceSubscriptions(
    subscriptions.value,
    instanceWebhooks,
    subscriptionResource,
  );

  await Promise.all(
    subscriptionsToRenew.map((subscription) =>
      client.patch(
        `/subscriptions('${odataLiteral(subscription.subscriptionId)}')`,
        { notificationUrl: subscription.notificationUrl, resource: subscription.resource },
        { headers: { "If-Match": subscription.etag } },
      ),
    ),
  );
  return subscriptionsToRenew;
};

const deleteSubscriptionsFn = async (
  client: HttpClient,
  subscriptions: SubscriptionRecord[],
): Promise<void> => {
  await Promise.all(
    subscriptions.map((subscription) =>
      client.delete(`/subscriptions('${odataLiteral(subscription.subscriptionId)}')`, {
        headers: { "If-Match": subscription.etag } as Record<string, string>,
      }),
    ),
  );
};

export const replaceSubscriptionsFn = async (
  client: HttpClient,
  notificationUrl: string,
  resource: string,
): Promise<SubscriptionRecord> => {
  const { value: previous } = await listSubscriptionsFn(client, new Set([notificationUrl]), true);
  await deleteSubscriptionsFn(client, previous);
  return createSubscriptionFn(client, notificationUrl, resource);
};

export const deleteAllSubscriptionsFn = async (
  client: HttpClient,
  instanceWebhooks: Set<string>,
): Promise<SubscriptionRecord[]> => {
  const subscriptions = await listSubscriptionsFn(client, instanceWebhooks, true);
  const subscriptionsToRemove = selectInstanceSubscriptions(subscriptions.value, instanceWebhooks);

  await deleteSubscriptionsFn(client, subscriptionsToRemove);
  return subscriptionsToRemove;
};
