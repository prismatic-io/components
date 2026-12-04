import { connection, driveOrSiteId, workbookId } from "../general";
import { name } from "./general";

export const createWorksheetsInputs = {
  connection,
  driveOrSiteId,
  workbookId: {
    ...workbookId,
    comments: "The ID of the workbook to create the worksheet in.",
  },
  name,
};
