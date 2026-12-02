const customersSubscription = {
  etag: 'W/"JzE5OzM3MzQyNTU5MTk5MTQwNDIzMTkxOzAwOyc="',
  subscriptionId: "ba1cba0177854a6091865452e017742b",
  notificationUrl: "https://hooks.example.com/trigger/SW5zdGFuY2VGbG93Q29uZmlnOjE2NzM4",
  resource: "api/v2.0/companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/customers",
  timestamp: 193385,
  userId: "3c8e4f1a-ee2b-429f-aa8c-5d4b8f2e6a19",
  lastModifiedDateTime: "2025-01-15T21:48:39Z",
  clientState: "",
  expirationDateTime: "2025-01-18T21:48:39Z",
  systemCreatedAt: "2025-01-15T21:48:40.577Z",
  systemCreatedBy: "3c8e4f1a-ee2b-429f-aa8c-5d4b8f2e6a19",
  systemModifiedAt: "2025-01-15T21:48:40.577Z",
  systemModifiedBy: "3c8e4f1a-ee2b-429f-aa8c-5d4b8f2e6a19",
};

const vendorsSubscription = {
  ...customersSubscription,
  etag: 'W/"JzE5OzQ4NTUxNzI2MzQwOTkxODI3MzQ1OzAwOyc="',
  subscriptionId: "6f2d9a4c1b8e4f37a5c0d2e9b7a41c63",
  resource: "api/v2.0/companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/vendors",
  timestamp: 193402,
  lastModifiedDateTime: "2025-01-15T21:52:07Z",
  expirationDateTime: "2025-01-18T21:52:07Z",
  systemCreatedAt: "2025-01-15T21:52:08.113Z",
  systemModifiedAt: "2025-01-15T21:52:08.113Z",
};

export const createEventSubscriptionExamplePayload = {
  data: {
    "@odata.context":
      "https://api.businesscentral.dynamics.com/v2.0/29dd78b9-6d0d-47ab-9427-2a49d9a1deb1/Production/api/v2.0/$metadata#subscriptions/$entity",
    ...customersSubscription,
  },
};

export const updateEventSubscriptionExamplePayload = {
  data: {
    "@odata.context":
      "https://api.businesscentral.dynamics.com/v2.0/29dd78b9-6d0d-47ab-9427-2a49d9a1deb1/Production/api/v2.0/$metadata#subscriptions/$entity",
    "@odata.etag": 'W/"JzE5OzU5NjY4ODM3NDUxMTAyOTM4NDU2OzAwOyc="',
    subscriptionId: customersSubscription.subscriptionId,
    notificationUrl: customersSubscription.notificationUrl,
    resource: customersSubscription.resource,
    timestamp: 193511,
    userId: customersSubscription.userId,
    lastModifiedDateTime: "2025-01-17T09:15:22Z",
    clientState: "",
    expirationDateTime: "2025-01-20T09:15:22Z",
    systemCreatedAt: customersSubscription.systemCreatedAt,
    systemCreatedBy: customersSubscription.systemCreatedBy,
    systemModifiedAt: "2025-01-17T09:15:22.930Z",
    systemModifiedBy: customersSubscription.systemModifiedBy,
  },
};

export const listSubscriptionsExamplePayload = {
  data: {
    "@odata.context":
      "https://api.businesscentral.dynamics.com/v2.0/29dd78b9-6d0d-47ab-9427-2a49d9a1deb1/Production/api/v2.0/$metadata#subscriptions",
    value: [customersSubscription, vendorsSubscription],
  },
};

export const deleteSubscriptionExamplePayload = {
  data: {
    success: true,
    id: customersSubscription.subscriptionId,
    message: "Subscription deleted successfully",
  },
};

export const deleteAllInstanceSubscriptionsExamplePayload = {
  data: {
    subscriptionsRemoved: [customersSubscription, vendorsSubscription],
  },
};

export const selectSubscriptionExamplePayload = {
  result: [
    { label: customersSubscription.resource, key: customersSubscription.subscriptionId },
    { label: vendorsSubscription.resource, key: vendorsSubscription.subscriptionId },
  ],
};
