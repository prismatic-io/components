import { input, util } from "@prismatic-io/spectral";
import { connectionInput, tagIdInput } from "./common";

const nameInput = input({
  label: "Name",
  type: "string",
  required: true,
  clean: util.types.toString,
  comments: "The tag name shown in Intercom, such as VIP.",
  placeholder: "Enter name",
});

export const createTagInputs = {
  connection: connectionInput,
  name: nameInput,
};

export const deleteTagInputs = {
  connection: connectionInput,
  id: tagIdInput,
};

export const listTagsInputs = { connection: connectionInput };

export const updateTagInputs = {
  connection: connectionInput,
  id: tagIdInput,
  name: nameInput,
};
