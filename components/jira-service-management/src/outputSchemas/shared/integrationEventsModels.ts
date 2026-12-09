export const eventsAsyncSuccessResponseSchema = {
  type: "object" as const,
  properties: {
    result: { type: "string" },
    requestId: { type: "string" },
    took: { type: "number" },
  },
};
