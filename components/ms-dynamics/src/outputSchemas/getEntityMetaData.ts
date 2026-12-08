import { outputSchema } from "@prismatic-io/spectral";
import { entityMetadataSchema } from "./metadata";

export const getEntityMetaDataOutputSchema = outputSchema({
  type: "actionOutput",
  schema: {
    type: "object",
    properties: { result: entityMetadataSchema },
    required: ["result"],
  },
});
