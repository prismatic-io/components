import { connection, driveOrSiteId, workbookId, worksheetId } from "../general";
import { tableId } from "./general";

export const getWorksheetsTablesInputs = {
  connection,
  driveOrSiteId,
  workbookId: {
    ...workbookId,
    comments: "The ID of the workbook that contains the table to retrieve.",
  },
  worksheetId: {
    ...worksheetId,
    comments:
      "The ID or name of the worksheet that contains the table to retrieve.",
  },
  tableId,
};
