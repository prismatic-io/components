import { fileSchema } from "./shared";

export const uploadFileOutputSchema = fileSchema;

export const getFileOutputSchema = fileSchema;

export const listFilesOutputSchema = {
  type: "array" as const,
  items: fileSchema,
};

export const deleteFileOutputSchema = {
  type: "string" as const,
};
