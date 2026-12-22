import { input } from "@prismatic-io/spectral";
import { connection, driveOrSiteId, workbookId, worksheetId } from "../general";
import { address } from "./general";
import { cleanString, mapModelArray } from "../../util";

const applyTo = input({
  label: "Apply To",
  type: "string",
  comments: "Determines the type of clear action.",
  required: false,
  model: mapModelArray(["All", "Formats", "Contents"]),
  clean: cleanString,
});

export const clearCellInputs = {
  connection,
  driveOrSiteId,
  workbookId: {
    ...workbookId,
    comments: "The ID of the workbook that contains the cells to clear.",
  },
  worksheetId: {
    ...worksheetId,
    comments:
      "The ID or name of the worksheet that contains the cells to clear.",
  },
  address: { ...address, comments: "The address of the range to clear." },
  applyTo,
};
