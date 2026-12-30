export const createPushNotificationOutputSchema = {
  type: "object" as const,
  properties: {
    historyId: { type: "string", format: "uint64" },
    expiration: { type: "string", format: "int64" },
  },
  required: [],
};
