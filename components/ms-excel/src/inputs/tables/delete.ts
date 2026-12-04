import { connection, driveOrSiteId, workbookId, worksheetId } from "../general";
import { tableId } from "./general";

export const deleteWorksheetsTablesInputs = {
  connection,
  driveOrSiteId,
  workbookId: {
    ...workbookId,
    comments:
      "The ID of the workbook that contains the worksheet that contains the table to delete.",
  },
  worksheetId: {
    ...worksheetId,
    comments:
      "The ID or name of the worksheet that contains the table to delete.",
  },
  tableId: {
    ...tableId,
    comments: "The ID or name of the table to delete.",
  },
};
