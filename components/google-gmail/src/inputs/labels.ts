import { input, util } from "@prismatic-io/spectral";
import { connectionInput, userIdInput } from "./common";

const labelName = input({
  label: "Label Name",
  type: "string",
  required: true,
  placeholder: "Enter label name",
  example: "Clients/Acme",
  comments:
    "The exact display name of the label to look up, case-sensitive. Nested labels use slash notation.",
  clean: util.types.toString,
});

export const getLabelByNameInputs = {
  connection: connectionInput,
  labelName,
  userId: userIdInput,
};

export const listLabelsInputs = { connection: connectionInput, userId: userIdInput };
