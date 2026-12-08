import { outputSchema } from "@prismatic-io/spectral";
import { dataverseRecordSchema } from "./records";

export const upsertEntityOutputSchema = outputSchema({
  type: "actionOutput",
  schema: dataverseRecordSchema,
});
