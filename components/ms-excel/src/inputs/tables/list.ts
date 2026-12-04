import {
  connection,
  driveOrSiteId,
  oDataParams,
  workbookId,
  worksheetId,
} from "../general";

export const listWorksheetsTablesInputs = {
  connection,
  driveOrSiteId,
  workbookId: {
    ...workbookId,
    comments: "The ID of the workbook that contains the tables.",
  },
  worksheetId: {
    ...worksheetId,
    comments: "The ID or name of the worksheet that contains the tables.",
  },
  ...oDataParams,
};

export const selectTableInputs = {
  connection,
  driveOrSiteId: { ...driveOrSiteId, dataSource: undefined },
  workbookId: {
    ...listWorksheetsTablesInputs.workbookId,
    dataSource: undefined,
  },
  worksheetId: {
    ...listWorksheetsTablesInputs.worksheetId,
    dataSource: undefined,
  },
};
