import { modelSchema } from "./shared";

export const getModelInfoOutputSchema = modelSchema;

export const listModelsOutputSchema = {
  type: "array" as const,
  items: modelSchema,
};
