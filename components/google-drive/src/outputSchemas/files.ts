import { emptyResponseSchema, fileListSchema, fileSchema } from "./common";

export const getFileMetadataOutputSchema = fileSchema;

export const createFileOutputSchema = fileSchema;

export const updateFileOutputSchema = fileSchema;

export const copyFileOutputSchema = fileSchema;

export const moveFileOutputSchema = fileSchema;

export const createFolderOutputSchema = fileSchema;

export const listFilesOutputSchema = fileListSchema;

export const listFoldersOutputSchema = fileListSchema;

export const searchFilesOutputSchema = fileListSchema;

export const searchFoldersOutputSchema = fileListSchema;

export const deleteFileOutputSchema = emptyResponseSchema;

export const emptyTrashOutputSchema = emptyResponseSchema;

export const listExportTypesOutputSchema = {
  type: "array" as const,
  items: { type: "string" },
};
