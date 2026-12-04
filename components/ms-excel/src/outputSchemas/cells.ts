export const getCellOutputSchema = {
  type: "object" as const,
  properties: {
    address: { type: "string" },
    addressLocal: { type: "string" },
    cellCount: { type: "integer" },
    columnCount: { type: "integer" },
    columnHidden: { type: "boolean" },
    columnIndex: { type: "integer" },
    formulas: { type: "array", items: { type: "array", items: {} } },
    formulasLocal: { type: "array", items: { type: "array", items: {} } },
    formulasR1C1: { type: "array", items: { type: "array", items: {} } },
    hidden: { type: "boolean" },
    numberFormat: { type: "array", items: { type: "array", items: {} } },
    rowCount: { type: "integer" },
    rowHidden: { type: "boolean" },
    rowIndex: { type: "integer" },
    text: { type: "array", items: { type: "array", items: {} } },
    valueTypes: { type: "array", items: { type: "array", items: {} } },
    values: { type: "array", items: { type: "array", items: {} } },
  },
  required: [
    "address",
    "cellCount",
    "columnCount",
    "columnIndex",
    "rowCount",
    "rowIndex",
  ],
};

export const getCellRangeOutputSchema = getCellOutputSchema;

export const updateCellRangeOutputSchema = getCellOutputSchema;

export const clearCellRangeOutputSchema = {
  type: "string" as const,
};

export const deleteCellRangeOutputSchema = {
  type: "string" as const,
};
