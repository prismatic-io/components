import { connection, driveOrSiteId, workbookId, worksheetId } from "../general";
import { tableId } from "../tables/general";
import { rowId } from "./general";

export const deleteRowsInputs = {
  connection,
  driveOrSiteId,
  workbookId: {
    ...workbookId,
    comments:
      "The ID of the workbook that contains the worksheet that contains the row to delete.",
  },
  worksheetId: {
    ...worksheetId,
    comments:
      "The ID or name of the worksheet that contains the row to delete.",
  },
  tableId: {
    ...tableId,
    comments: "The ID or name of the table that contains the row to delete.",
  },
  rowId: {
    ...rowId,
    comments: "The index of the row to delete.",
  },
};
