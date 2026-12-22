import { input, util } from "@prismatic-io/spectral";
import { connection, driveOrSiteId, workbookId, worksheetId } from "../general";
import { address } from "./general";
import { mapModelArray } from "../../util";

const shift = input({
  label: "Shift",
  comments: "Specifies which way to shift the cells.",
  type: "string",
  required: true,
  model: mapModelArray(["Up", "Left"]),
  clean: util.types.toString,
});

export const deleteCellRangeInputs = {
  connection,
  driveOrSiteId,
  workbookId: {
    ...workbookId,
    comments:
      "The ID of the workbook that contains the worksheet that contains the cells to delete.",
  },
  worksheetId: {
    ...worksheetId,
    comments:
      "The ID or name of the worksheet that contains the cells to delete.",
  },
  address: { ...address, comments: "The address of the range to delete." },
  shift,
};
