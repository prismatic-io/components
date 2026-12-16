const policySchema = {
  type: "object" as const,
  properties: {
    version: { type: "integer" },
    bindings: {
      type: "array",
      items: {
        type: "object",
        properties: {
          role: { type: "string" },
          members: { type: "array", items: { type: "string" } },
          condition: {
            type: "object",
            properties: {
              expression: { type: "string" },
              title: { type: "string" },
              description: { type: "string" },
              location: { type: "string" },
            },
            required: [],
          },
        },
        required: [],
      },
    },
    etag: { type: "string" },
  },
  required: [],
};

export const getPolicyOutputSchema = policySchema;

export const setPolicyOutputSchema = policySchema;

export const setTopicIamPolicyOutputSchema = policySchema;
