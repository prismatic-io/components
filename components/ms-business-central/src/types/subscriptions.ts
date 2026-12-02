export interface ApiSubscription {
  "@odata.etag": string;
  notificationUrl: string;
  subscriptionId: string;
  resource: string;
  [key: string]: unknown;
}

export interface SubscriptionRecord {
  etag: string;
  notificationUrl: string;
  subscriptionId: string;
  resource: string;
  [key: string]: unknown;
}

export interface ListSubscriptionsResponse<TSubscription = SubscriptionRecord> {
  "@odata.context": string;
  value: TSubscription[];
}
