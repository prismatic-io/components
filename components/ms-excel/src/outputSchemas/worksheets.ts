const workbookWorksheetSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    name: { type: "string" },
    position: { type: "integer" },
    visibility: {
      type: "string",
      enum: ["Visible", "Hidden", "VeryHidden"],
    },
  },
  required: ["id", "name", "position", "visibility"],
};

export const getWorksheetOutputSchema = workbookWorksheetSchema;

export const createWorksheetOutputSchema = workbookWorksheetSchema;

export const updateWorksheetOutputSchema = workbookWorksheetSchema;

export const listWorksheetsOutputSchema = {
  type: "object" as const,
  properties: {
    value: { type: "array", items: workbookWorksheetSchema },
  },
  required: ["value"],
};

export const deleteWorksheetOutputSchema = {
  type: "string" as const,
};
