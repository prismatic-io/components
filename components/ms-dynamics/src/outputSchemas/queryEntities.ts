import { outputSchema } from "@prismatic-io/spectral";
import { dataverseRowItemSchema } from "./records";

export const queryEntitiesOutputSchema = outputSchema({
  type: "actionOutput",
  schema: {
    type: "object",
    properties: {
      "@odata.context": { type: "string" },
      oDataContext: { type: "string" },
      value: { type: "array", items: dataverseRowItemSchema },
      "@odata.nextLink": { type: "string" },
      oDataNextLink: { type: "string" },
    },
    required: ["value"],
  },
});
