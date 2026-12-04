import { connection, driveOrSiteId, workbookId, worksheetId } from "../general";
import { tableId } from "../tables/general";
import { columnId } from "./general";

export const deleteColumnInputs = {
  connection,
  driveOrSiteId,
  workbookId: {
    ...workbookId,
    comments:
      "The ID of the workbook that contains the worksheet that contains the column to delete.",
  },
  worksheetId: {
    ...worksheetId,
    comments:
      "The ID or name of the worksheet that contains the column to delete.",
  },
  tableId: {
    ...tableId,
    comments: "The ID or name of the table that contains the column to delete.",
  },
  columnId: {
    ...columnId,
    comments: "The ID or name of the column to delete.",
  },
};
