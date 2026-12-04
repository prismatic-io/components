import { connection, driveOrSiteId, workbookId, worksheetId } from "../general";
import { tableId } from "../tables/general";
import { columnId } from "./general";

export const getColumnInputs = {
  connection,
  driveOrSiteId,
  workbookId: {
    ...workbookId,
    comments: "The ID of the workbook that contains the column.",
  },
  worksheetId: {
    ...worksheetId,
    comments: "The ID or name of the worksheet that contains the column.",
  },
  tableId: {
    ...tableId,
    comments: "The ID or name of the table that contains the column.",
  },
  columnId,
};
