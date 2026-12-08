import { outputSchema } from "@prismatic-io/spectral";
import { dataverseRowItemSchema } from "./records";

export const fetchXmlOutputSchema = outputSchema({
  type: "actionOutput",
  schema: {
    type: "object",
    properties: {
      "@odata.context": { type: "string" },
      oDataContext: { type: "string" },
      value: { type: "array", items: dataverseRowItemSchema },
      "@Microsoft.Dynamics.CRM.fetchxmlpagingcookie": { type: "string" },
      "@Microsoft.Dynamics.CRM.morerecords": { type: "boolean" },
      PagingInfo: {
        type: "object",
        properties: {
          cookie: { type: "string" },
          page: { type: "integer" },
          nextPage: { type: "integer" },
        },
        required: ["cookie", "page", "nextPage"],
      },
    },
    required: ["value"],
  },
});
