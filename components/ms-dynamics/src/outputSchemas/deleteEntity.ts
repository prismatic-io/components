import { outputSchema } from "@prismatic-io/spectral";
import { deleteResultSchema } from "./common";

export const deleteEntityOutputSchema = outputSchema({
  type: "actionOutput",
  schema: deleteResultSchema,
});
