const workbookTableColumnSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    index: { type: "integer" },
    name: { type: "string" },
    values: { type: "array", items: { type: "array", items: {} } },
  },
  required: ["id", "index", "name"],
};

export const getColumnOutputSchema = workbookTableColumnSchema;

export const createColumnOutputSchema = workbookTableColumnSchema;

export const updateColumnOutputSchema = workbookTableColumnSchema;

export const listColumnsOutputSchema = {
  type: "object" as const,
  properties: {
    value: { type: "array", items: workbookTableColumnSchema },
  },
  required: ["value"],
};

export const deleteColumnOutputSchema = {
  type: "string" as const,
};
