import { input, util } from "@prismatic-io/spectral";
import { NEWEST_FILES_DEFAULT } from "../constants";
import { cleanIntegerInput, cleanStringInput } from "../util";

const filterFolderId = input({
  label: "Folder ID",
  type: "string",
  required: false,
  placeholder: "Enter folder ID",
  comments: "Lists only the files in this folder. Leave empty to list files from every folder.",
  example: "1cv7p8FHc8g6RrJC6DY3yM4qZypxsite7",
  clean: cleanStringInput,
});

const includeSubfolders = input({
  label: "Include Subfolders",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, also lists the files in every folder below Folder ID. Ignored when Folder ID is empty.",
  clean: util.types.toBool,
});

const newestOnly = input({
  label: "Newest Files Only",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, loads only the most recently modified files, up to Page Size, in one request. When false, loads every file.",
  clean: util.types.toBool,
});

const newestFilesPageSize = input({
  label: "Page Size",
  type: "string",
  required: false,
  placeholder: "Enter page size (1-1000)",
  comments: `With Newest Files Only, how many of the newest files to load, from 1 to 1000 (default ${NEWEST_FILES_DEFAULT}). Ignored otherwise.`,
  example: "100",
  clean: cleanIntegerInput,
});

export const fileListFilterInputs = {
  filterFolderId,
  includeSubfolders,
  newestOnly,
  pageSize: newestFilesPageSize,
};

const NOT_USED_BY_ACTION = "Narrows the File ID dropdown only; not used when the step runs.";

export const fileListFilterActionInputs = {
  filterFolderId: {
    ...filterFolderId,
    label: "File List Folder ID",
    comments: `Lists only the files in this folder in the File ID dropdown. ${NOT_USED_BY_ACTION}`,
    dataSource: "selectFolder",
  },
  includeSubfolders: {
    ...includeSubfolders,
    label: "File List Includes Subfolders",
    comments: `When true, the File ID dropdown also lists files in every folder below File List Folder ID. ${NOT_USED_BY_ACTION}`,
  },
  newestOnly: {
    ...newestOnly,
    label: "File List Newest Files Only",
    comments: `When true, the File ID dropdown loads only the most recently modified files, up to File List Page Size. ${NOT_USED_BY_ACTION}`,
  },
  pageSize: {
    ...newestFilesPageSize,
    label: "File List Page Size",
    comments: `With File List Newest Files Only, how many of the newest files the File ID dropdown loads, from 1 to 1000 (default ${NEWEST_FILES_DEFAULT}). ${NOT_USED_BY_ACTION}`,
  },
};
