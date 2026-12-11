export const tagSchema = {
  type: "object" as const,
  properties: {
    systemTag: {
      type: "boolean",
    },
    description: {
      type: "string",
    },
    dynamicRules: {
      type: "array",
      items: {
        type: "object",
        properties: {
          memberType: {
            type: "string",
          },
          rules: {
            type: "object",
            properties: {
              values: {
                type: "array",
                items: {
                  type: "string",
                },
              },
              items: {
                type: "array",
                items: {
                  type: "string",
                },
              },
              operation: {
                type: "string",
              },
              name: {
                type: "string",
              },
              value: {
                type: "string",
              },
            },
          },
        },
      },
    },
    name: {
      type: "string",
    },
    id: {
      type: "string",
    },
    instanceTenantId: {
      type: "string",
    },
  },
  required: [],
};

export const tagTaskReferenceSchema = {
  type: "object" as const,
  properties: {
    taskId: {
      type: "string",
    },
    url: {
      type: "string",
    },
  },
  required: [],
};

export const listTagsOutputSchema = {
  type: "object" as const,
  properties: {
    response: {
      type: "array",
      items: tagSchema,
    },
  },
  required: ["response"],
};

export const getTagMembersOutputSchema = {
  type: "object" as const,
  properties: {
    response: {
      type: "array",
      items: {
        type: "object",
        properties: {
          instanceUuid: {
            type: "string",
          },
        },
        required: [],
        additionalProperties: true,
      },
    },
  },
  required: ["response"],
};

export const createTagOutputSchema = {
  type: "object" as const,
  properties: {
    version: {
      type: "string",
    },
    response: tagTaskReferenceSchema,
  },
  required: [],
};

export const addMembersToTagOutputSchema = {
  type: "object" as const,
  properties: {
    version: {
      type: "string",
    },
    response: tagTaskReferenceSchema,
  },
  required: [],
};
