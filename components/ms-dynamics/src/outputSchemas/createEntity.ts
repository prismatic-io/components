import { outputSchema } from "@prismatic-io/spectral";
import { dataverseRecordSchema } from "./records";

export const createEntityOutputSchema = outputSchema({
  type: "actionOutput",
  schema: dataverseRecordSchema,
});
