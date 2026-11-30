export const pingOutputSchema = {
  type: "object" as const,
  properties: {
    health_status: {
      type: "string",
    },
  },
};
