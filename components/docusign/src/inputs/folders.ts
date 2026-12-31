import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import {
  connection,
  count,
  fetchAll,
  include,
  includeItems,
  startPosition,
  subFolderDepth,
  userFilter,
} from "./common";

const folderId = input({
  label: "Folder ID",
  type: "string",
  required: true,
  comments: "The unique identifier for the folder.",
  example: "d6f6a764-1021-43df-b8db-06c5477dd28a",
  placeholder: "Enter Folder ID",
  clean: util.types.toString,
});

export const listFolderItemsInputs = {
  connection,
  folderId,
  fetchAll,
  includeItems,
};

const pagination = structuredObjectInput({
  label: "Pagination",
  required: false,
  comments: "Page and page-size controls.",
  inputs: { startPosition, count },
});

export const listFoldersInputs = {
  connection,
  fetchAll,
  pagination,
  include,
  includeItems,
  subFolderDepth,
  userFilter,
};
