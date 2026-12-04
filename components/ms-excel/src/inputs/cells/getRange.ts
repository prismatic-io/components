import { connection, driveOrSiteId, workbookId, worksheetId } from "../general";

export const getCellRangeInputs = {
  connection,
  driveOrSiteId,
  workbookId: {
    ...workbookId,
    comments: "The ID of the workbook that contains the cell range.",
  },
  worksheetId: {
    ...worksheetId,
    comments: "The ID or name of the worksheet that contains the cell range.",
  },
};
