import { outputSchema } from "@prismatic-io/spectral";
import { dataverseRecordSchema } from "./records";

export const updateEntityOutputSchema = outputSchema({
  type: "actionOutput",
  schema: { ...dataverseRecordSchema, type: ["object", "boolean"] },
});
