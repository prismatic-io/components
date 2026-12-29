import { input, util } from "@prismatic-io/spectral";
import { toOptionalString, toStringList } from "../utils";
import { connection, fetchAll, filter, pagination, pipeSort } from "./common";

export const query = input({
  label: "Query",
  type: "string",
  required: false,
  comments:
    "A free text search across the record body. Use alongside or instead of an FQL filter.",
  clean: toOptionalString,
  placeholder: "Enter a search term",
  example: "ransomware",
});

const intelFields = input({
  label: "Fields",
  type: "string",
  required: false,
  collection: "valuelist",
  comments:
    "Limits the returned records to these properties. Use __full__ for the complete record, or __basic__ for a summary.",
  clean: toStringList,
  placeholder: "Enter a property name",
  example: "__basic__",
});

const includeDeleted = input({
  label: "Include Deleted",
  type: "boolean",
  required: false,
  default: "false",
  comments: "When true, includes indicators that have been retired.",
  clean: util.types.toBool,
});

const includeRelations = input({
  label: "Include Relations",
  type: "boolean",
  required: false,
  default: "true",
  comments:
    "When true, includes the related actors, malware families, and reports for each indicator.",
  clean: util.types.toBool,
});

export const searchIntelActorsInputs = {
  connection,
  fetchAll,
  filter: { ...filter, example: "created_date:>1735689600" },
  query,
  pagination,
  sort: { ...pipeSort, example: "created_date|asc" },
  fields: intelFields,
};

export const searchIntelIndicatorsInputs = {
  connection,
  fetchAll,
  filter: { ...filter, example: "published_date:>1735689600" },
  query,
  pagination,
  sort: { ...pipeSort, example: "published_date|asc" },
  includeDeleted,
  includeRelations,
};

export const searchIntelReportsInputs = {
  connection,
  fetchAll,
  filter: { ...filter, example: "created_date:>1735689600" },
  query,
  pagination,
  sort: { ...pipeSort, example: "created_date|asc" },
  fields: intelFields,
};
