import { input, util } from "@prismatic-io/spectral";

export const connection = input({
  label: "Connection",
  type: "connection",
  required: true,
  comments: "The First Resonance ION connection to use.",
});

const graphQLQuery = input({
  label: "GraphQL Query",
  type: "code",
  required: true,
  language: "graphql",
  comments:
    "The GraphQL query to execute against the ION API. Use the [ION GraphQL API documentation](https://manual.firstresonance.io/api/about-graphql) for the available queries and mutations.",
  example: "query {\n  me {\n    id\n    name\n    email\n  }\n}",
  placeholder: "Enter GraphQL query",
  clean: util.types.toString,
});

export const graphQLVariables = input({
  label: "GraphQL Variables",
  type: "data",
  required: false,
  comments:
    "Variables to pass to the GraphQL query, referenced in the query as $name. Passing values as variables keeps them out of the query text.",
  example: JSON.stringify({ id: "123" }, null, 2),
});

export const rawRequestInputs = {
  connection,
  query: graphQLQuery,
  variables: graphQLVariables,
};
