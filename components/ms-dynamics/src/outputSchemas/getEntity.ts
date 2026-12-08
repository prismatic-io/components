import { outputSchema } from "@prismatic-io/spectral";
import { dataverseRecordSchema } from "./records";

export const getEntityOutputSchema = outputSchema({
  type: "actionOutput",
  schema: dataverseRecordSchema,
});
