export const listProjectsOutputSchema = {
  type: "object" as const,
  properties: {
    kind: { type: "string" },
    etag: { type: "string" },
    nextPageToken: { type: "string" },
    totalItems: { type: "integer" },
    projects: {
      type: "array",
      items: {
        type: "object" as const,
        properties: {
          kind: { type: "string" },
          id: { type: "string" },
          numericId: { type: "string" },
          projectReference: {
            type: "object" as const,
            properties: {
              projectId: { type: "string" },
            },
          },
          friendlyName: { type: "string" },
        },
      },
    },
  },
};

export const getServiceAccountOutputSchema = {
  type: "object" as const,
  properties: {
    kind: { type: "string" },
    email: { type: "string" },
  },
  required: ["kind", "email"],
};
