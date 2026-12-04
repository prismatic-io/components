const workbookTableRowSchema = {
  type: "object" as const,
  properties: {
    index: { type: "integer" },
    values: { type: "array", items: { type: "array", items: {} } },
  },
  required: ["index"],
};

export const createRowOutputSchema = workbookTableRowSchema;

export const createMultipleRowsOutputSchema = workbookTableRowSchema;

export const listRowsOutputSchema = {
  type: "object" as const,
  properties: {
    value: { type: "array", items: workbookTableRowSchema },
  },
  required: ["value"],
};
