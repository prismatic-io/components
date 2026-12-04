import { connection, driveOrSiteId, workbookId, worksheetId } from "../general";
import { tableId } from "../tables/general";
import { rowId } from "./general";

export const getRowsInputs = {
  connection,
  driveOrSiteId,
  workbookId: {
    ...workbookId,
    comments: "The ID of the workbook that contains the row.",
  },
  worksheetId: {
    ...worksheetId,
    comments: "The ID or name of the worksheet that contains the row.",
  },
  tableId: {
    ...tableId,
    comments: "The ID or name of the table that contains the row.",
  },
  rowId,
};
