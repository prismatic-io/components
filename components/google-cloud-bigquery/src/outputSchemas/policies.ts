export const policyOutputSchema = {
  type: "object" as const,
  properties: {
    version: { type: "integer" },
    etag: { type: "string" },
    bindings: {
      type: "array",
      items: {
        type: "object" as const,
        properties: {
          role: { type: "string" },
          members: {
            type: "array",
            items: { type: "string" },
          },
          condition: {
            type: "object" as const,
            properties: {
              expression: { type: "string" },
              title: { type: "string" },
              description: { type: "string" },
              location: { type: "string" },
            },
          },
        },
      },
    },
    auditConfigs: {
      type: "array",
      items: {
        type: "object" as const,
        properties: {
          service: { type: "string" },
          auditLogConfigs: {
            type: "array",
            items: {
              type: "object" as const,
              properties: {
                logType: { type: "string" },
                exemptedMembers: {
                  type: "array",
                  items: { type: "string" },
                },
              },
            },
          },
        },
      },
    },
  },
};
