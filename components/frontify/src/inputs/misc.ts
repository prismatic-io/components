import { input, util } from "@prismatic-io/spectral";
import { cleanVariablesInput } from "../utils/cleanVariablesInput";
import { connection } from "./common";

export const getCurrentUserInputs = {
  connection,
};

export const rawRequestInputs = {
  connection,
  query: input({
    label: "Query or Mutation",
    comments: "Provide a query or mutation for the GraphQL request.",
    type: "code",
    required: true,
    language: "graphql",
    example: `
      query getCurrentUser {
        currentUser {
          id
          email
          name         
        }
      }
    `,
    placeholder: "Enter GraphQL query or mutation",
    clean: util.types.toString,
  }),
  variableMap: input({
    label: "GraphQL Variables",
    comments:
      "The variables referenced by the query or mutation, as key-value pairs.",
    type: "string",
    collection: "keyvaluelist",
    required: false,
    example: JSON.stringify({ key: "libraryId", value: "eyJpZGVudGl..." }),
    placeholder: "Enter GraphQL variables",
    clean: cleanVariablesInput,
  }),
};
