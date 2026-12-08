import { outputSchema } from "@prismatic-io/spectral";

export const createAttributeOutputSchema = outputSchema({
  type: "actionOutput",
  schema: { type: "string", format: "uuid" },
});
