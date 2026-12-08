import { outputSchema } from "@prismatic-io/spectral";
import { deleteResultSchema } from "./common";

export const updateAttributeOutputSchema = outputSchema({
  type: "actionOutput",
  schema: deleteResultSchema,
});
