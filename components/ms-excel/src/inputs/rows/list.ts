import {
  connection,
  driveOrSiteId,
  oDataParams,
  workbookId,
  worksheetId,
} from "../general";
import { tableId } from "../tables/general";

export const listRowsInputs = {
  connection,
  driveOrSiteId,
  workbookId: {
    ...workbookId,
    comments: "The ID of the workbook that contains the rows.",
  },
  worksheetId: {
    ...worksheetId,
    comments: "The ID or name of the worksheet that contains the rows.",
  },
  tableId: {
    ...tableId,
    comments: "The ID or name of the table that contains the rows.",
  },
  ...oDataParams,
};
