const workbookTableSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    name: { type: "string" },
    showHeaders: { type: "boolean" },
    showTotals: { type: "boolean" },
    style: { type: "string" },
    highlightFirstColumn: { type: "boolean" },
    highlightLastColumn: { type: "boolean" },
    showBandedColumns: { type: "boolean" },
    showBandedRows: { type: "boolean" },
    showFilterButton: { type: "boolean" },
    legacyId: { type: "string" },
  },
  required: ["id", "name"],
};

export const getTableOutputSchema = workbookTableSchema;

export const createTableOutputSchema = workbookTableSchema;

export const updateTableOutputSchema = workbookTableSchema;

export const listTablesOutputSchema = {
  type: "object" as const,
  properties: {
    value: { type: "array", items: workbookTableSchema },
  },
  required: ["value"],
};

export const deleteTableOutputSchema = {
  type: "string" as const,
};
