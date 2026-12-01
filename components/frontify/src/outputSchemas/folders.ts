export const createFolderOutputSchema = {
  type: "object" as const,
  properties: {
    createFolder: {
      type: ["object", "null"],
      properties: {
        folder: {
          type: ["object", "null"],
          properties: {
            id: { type: "string" },
          },
          required: ["id"],
        },
      },
      required: ["folder"],
    },
  },
  required: ["createFolder"],
};

export const deleteFoldersOutputSchema = {
  type: "object" as const,
  properties: {
    deleteFolders: {
      type: ["object", "null"],
      properties: {
        ids: {
          type: ["array", "null"],
          items: { type: "string" },
        },
      },
      required: ["ids"],
    },
  },
  required: ["deleteFolders"],
};

export const moveFoldersOutputSchema = {
  type: "object" as const,
  properties: {
    moveFolders: {
      type: ["object", "null"],
      properties: {
        ids: {
          type: ["array", "null"],
          items: { type: "string" },
        },
      },
      required: ["ids"],
    },
  },
  required: ["moveFolders"],
};

export const updateFolderOutputSchema = {
  type: "object" as const,
  properties: {
    updateFolder: {
      type: ["object", "null"],
      properties: {
        folder: {
          type: ["object", "null"],
          properties: {
            id: { type: "string" },
          },
          required: ["id"],
        },
      },
      required: ["folder"],
    },
  },
  required: ["updateFolder"],
};
