import { connection, driveOrSiteId, workbookId, worksheetId } from "../general";
import { column, row } from "./general";

export const getCellInputs = {
  connection,
  driveOrSiteId,
  workbookId: {
    ...workbookId,
    comments: "The ID of the workbook that contains the cell.",
  },
  worksheetId: {
    ...worksheetId,
    comments: "The ID or name of the worksheet that contains the cell.",
  },
  row,
  column,
};
