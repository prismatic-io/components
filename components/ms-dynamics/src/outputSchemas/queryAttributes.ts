import { outputSchema } from "@prismatic-io/spectral";
import { attributeMetadataProperties } from "./metadata";

export const queryAttributesOutputSchema = outputSchema({
  type: "actionOutput",
  schema: {
    type: "object",
    properties: {
      "@odata.context": { type: "string" },
      oDataContext: { type: "string" },
      value: {
        type: "array",
        items: {
          type: "object",
          properties: attributeMetadataProperties,
          required: [],
          additionalProperties: true,
        },
      },
    },
    required: ["value"],
  },
});
