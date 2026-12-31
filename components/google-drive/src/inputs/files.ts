import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { cleanOptionalDataInput, cleanStringInput } from "../util";
import {
  connection,
  driveId,
  fetchAll,
  fields,
  folderId,
  pagination,
  query,
  searchQuery,
} from "./common";
import { fileListFilterActionInputs } from "./fileListFilters";

export const fileId = input({
  label: "File ID",
  placeholder: "Enter File ID",
  type: "string",
  required: true,
  example: "1a2b3c4d5e6f7g8h9i0j",
  clean: util.types.toString,
  comments:
    "A unique opaque ID for each file. File IDs are stable throughout the life of the file, even if the file name changes.",
  dataSource: "selectFiles",
});

export const fileName = input({
  label: "File Name",
  placeholder: "Enter file name",
  type: "string",
  required: false,
  example: "My Document.pdf",
  comments: "The name of the file.",
  clean: cleanStringInput,
});

export const fileContent = input({
  label: "File Content",
  placeholder: "Enter file content",
  type: "string",
  required: true,
  example: "My Example File Contents",
  comments:
    "The binary or text body of the file. Images, videos, text, and PDF files can be stored in Google Drive.",
  clean: util.types.toData,
});

export const exportType = input({
  label: "Preferred Export Type",
  type: "string",
  required: false,
  placeholder: "Enter MIME type",
  comments:
    "The MIME type to export the file as. Required for Google Workspace files (Docs, Sheets, Slides), which can only be downloaded by export, and must be one of the file's available export types (see List File's Export Types). Ignored for other files.",
  example: "application/pdf",
  clean: cleanStringInput,
});

export const metadataFields = input({
  label: "Fields",
  type: "string",
  required: true,
  comments: "A comma separated list of fields to return in the response.",
  example: "id,name,mimeType,thumbnailLink",
  placeholder: "Enter comma separated fields",
  clean: util.types.toString,
});

export const filesContainingSearchQuery = input({
  label: "Files Containing Search Query",
  type: "boolean",
  required: false,
  comments: "When true, searches for files that contain the provided search query in their name.",
  clean: util.types.toBool,
  default: "false",
});

export const filters = structuredObjectInput({
  label: "Filters",
  required: false,
  comments: "Optional query controls to sort and refine the results.",
  inputs: { searchQuery, filesContainingSearchQuery, query },
});

export const copyFileInputs = {
  connection,
  ...fileListFilterActionInputs,
  fileId,
  fileName,
  folderId,
};

export const createFileInputs = {
  connection,
  fileContent,
  fileName: { ...fileName, required: true, clean: util.types.toString },
  folderId: { ...folderId, label: "Parent Folder ID" },
  fields,
};

export const deleteFileInputs = { connection, ...fileListFilterActionInputs, fileId, fields };

export const getFileInputs = { connection, ...fileListFilterActionInputs, fileId, exportType };

export const getFileMetadataInputs = {
  connection,
  ...fileListFilterActionInputs,
  fileId,
  metadataFields,
};

export const listExportTypesInputs = { connection, ...fileListFilterActionInputs, fileId };

export const listFilesInputs = {
  connection,
  driveId,
  fetchAll,
  pagination,
  fields,
  query,
};

export const moveFileInputs = {
  connection,
  ...fileListFilterActionInputs,
  fileId,
  folderId: { ...folderId, required: true, clean: util.types.toString },
};

export const searchFilesInputs = {
  connection,
  driveId,
  fetchAll,
  pagination,
  folderId: { ...folderId, label: "Parent Folder ID" },
  filters,
  fields,
};

export const updateFileInputs = {
  connection,
  ...fileListFilterActionInputs,
  fileId,
  fileContent: {
    ...fileContent,
    required: false,
    clean: cleanOptionalDataInput,
    comments:
      "The new binary or text body of the file. Leave empty to keep the current content and update only the file's metadata.",
  },
  fileName: {
    ...fileName,
    comments:
      "The new name of the file, including its extension. Leave empty to keep the current name.",
  },
  fields,
};
