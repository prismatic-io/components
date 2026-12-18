import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { cleanString, jsonInputClean } from "../util";
import { connectionInput, datasetId, kind, projectId, tableId } from "./common";

const skipInvalidRows = input({
  label: "Skip Invalid Rows",
  type: "boolean",
  clean: util.types.toBool,
  comments:
    "When true, inserts all valid rows of a request even if invalid rows exist. Default is false, which causes the entire request to fail if any invalid rows exist.",
  required: false,
});

const ignoreUnknownValues = input({
  label: "Ignore Unknown Values",
  type: "boolean",
  clean: util.types.toBool,
  comments:
    "When true, accepts rows that contain values that do not match the schema. The unknown values are ignored. Default is false, which treats unknown values as errors.",
  required: false,
});

const templateSuffix = input({
  label: "Template Suffix",
  type: "string",
  clean: cleanString,
  comments:
    "Optional. If specified, treats the destination table as a base template, and inserts the rows into an instance table named '{destination}{templateSuffix}'. BigQuery will manage creation of the instance table, using the schema of the base template table. See [template tables](https://cloud.google.com/bigquery/streaming-data-into-bigquery#template-tables) for considerations.",
  example: "_20240101",
  placeholder: "Enter template suffix",
  required: false,
});

const rows = input({
  label: "Rows",
  type: "code",
  language: "json",
  comments:
    "An array of row objects to insert into the table. Each entry contains an optional insertId for deduplication and a json object with the row data.",
  example: JSON.stringify([
    {
      insertId: "string",
      json: "follow this structure: https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#google.protobuf.Struct",
    },
  ]),
  clean: jsonInputClean,
  required: false,
});

export const tableDataInsertAllAdditionalFields = structuredObjectInput({
  label: "Additional Fields",
  required: false,
  comments:
    "Optional insert controls for row validation and template-table behavior.",
  inputs: {
    kind,
    skipInvalidRows,
    ignoreUnknownValues,
    templateSuffix,
  },
});

export const tableDataInsertAllInputs = {
  connectionInput,
  projectId,
  datasetId,
  tableId,
  rows,
  additionalFields: tableDataInsertAllAdditionalFields,
};
