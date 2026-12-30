export interface PubSubResourceNames {
  topicName: string;
  subscriptionName: string;
}

export interface ManagedWatchState extends Partial<PubSubResourceNames> {
  historyId: string;
}
