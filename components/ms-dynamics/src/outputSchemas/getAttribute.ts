import { outputSchema } from "@prismatic-io/spectral";
import { attributeMetadataProperties } from "./metadata";

export const getAttributeOutputSchema = outputSchema({
  type: "actionOutput",
  schema: {
    type: "object",
    properties: {
      "@odata.context": { type: "string" },
      oDataContext: { type: "string" },
      ...attributeMetadataProperties,
    },
    required: ["@odata.context", "oDataContext"],
    additionalProperties: true,
  },
});
