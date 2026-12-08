import { outputSchema } from "@prismatic-io/spectral";
import { dataverseRowItemSchema } from "./records";

export const batchEntityActionsOutputSchema = outputSchema({
  type: "actionOutput",
  schema: {
    type: "array",
    items: {
      type: ["object", "string", "boolean", "null"],
      properties: {
        index: { type: "integer" },
        reference: { type: ["string", "null"] },
        action: { type: "string", enum: ["create", "update", "delete"] },
        collection: { type: "string" },
        success: { type: "boolean" },
        id: { type: ["string", "null"] },
        record: { ...dataverseRowItemSchema, type: ["object", "null"] },
        error: {
          type: ["object", "null"],
          properties: {
            status: { type: ["integer", "null"] },
            code: { type: ["string", "null"] },
            message: { type: "string" },
          },
          required: ["status", "code", "message"],
        },
        "@odata.etag": { type: "string" },
      },
      required: [],
      additionalProperties: true,
    },
  },
});
