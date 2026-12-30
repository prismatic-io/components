export const getCurrentUserOutputSchema = {
  type: "object" as const,
  properties: {
    emailAddress: { type: "string" },
    messagesTotal: { type: "integer" },
    threadsTotal: { type: "integer" },
    historyId: { type: "string", format: "uint64" },
  },
  required: [],
};
