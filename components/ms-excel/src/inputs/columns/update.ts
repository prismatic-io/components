import { cleanCode } from "../../util";
import { connection, driveOrSiteId, workbookId, worksheetId } from "../general";
import { tableId } from "../tables/general";
import { columnId, values } from "./general";

export const updateColumnInputs = {
  connection,
  driveOrSiteId,
  workbookId: {
    ...workbookId,
    comments:
      "The ID of the workbook that contains the worksheet that contains the column to update.",
  },
  worksheetId: {
    ...worksheetId,
    comments:
      "The ID or name of the worksheet that contains the column to update.",
  },
  tableId: {
    ...tableId,
    comments: "The ID or name of the table that contains the column to update.",
  },
  columnId: {
    ...columnId,
    comments: "The ID or name of the column to update.",
  },
  values: {
    ...values,
    comments: "Represents the raw values of the specified range.",
    required: false,
    example: JSON.stringify(
      [
        [1, 2, 3],
        [4, 5, 6],
      ],
      null,
      2,
    ),
    clean: cleanCode,
  },
};
