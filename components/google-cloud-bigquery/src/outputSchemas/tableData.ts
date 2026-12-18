export const tableDataInsertAllOutputSchema = {
  type: "object" as const,
  properties: {
    kind: { type: "string" },
    insertErrors: {
      type: "array",
      items: {
        type: "object" as const,
        properties: {
          index: { type: "integer" },
          errors: {
            type: "array",
            items: {
              type: "object" as const,
              properties: {
                reason: { type: "string" },
                location: { type: "string" },
                debugInfo: { type: "string" },
                message: { type: "string" },
              },
            },
          },
        },
      },
    },
  },
  required: ["kind"],
};
