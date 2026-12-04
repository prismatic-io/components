import {
  connection,
  driveOrSiteId,
  oDataParams,
  workbookId,
  worksheetId,
} from "../general";
import { tableId } from "../tables/general";

export const listColumnsInputs = {
  connection,
  driveOrSiteId,
  workbookId: {
    ...workbookId,
    comments: "The ID of the workbook that contains the columns.",
  },
  worksheetId: {
    ...worksheetId,
    comments: "The ID or name of the worksheet that contains the columns.",
  },
  tableId: {
    ...tableId,
    comments: "The ID or name of the table that contains the columns.",
  },
  ...oDataParams,
};

export const selectColumnInputs = {
  connection,
  driveOrSiteId: { ...driveOrSiteId, dataSource: undefined },
  workbookId: { ...listColumnsInputs.workbookId, dataSource: undefined },
  worksheetId: {
    ...listColumnsInputs.worksheetId,
    dataSource: undefined,
  },
  tableId: { ...listColumnsInputs.tableId, dataSource: undefined },
};
