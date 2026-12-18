import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { cleanString, jsonInputClean } from "../util";
import {
  connectionInput,
  datasetId,
  defaultCollation,
  defaultRoundingMode,
  description,
  encryptionConfiguration,
  expirationTime,
  fetchAll,
  friendlyName,
  kind,
  labels,
  projectId,
  selectedFields,
  tableId,
} from "./common";
import { tableListPaginationFields } from "./pagination";

const requirePartitionFilter = input({
  label: "Require Partition Filter",
  type: "boolean",
  clean: util.types.toBool,
  comments:
    "When true, queries over this table require a partition filter that can be used for partition elimination to be specified.",
  required: false,
});

const maxStaleness = input({
  label: "Max Staleness",
  type: "string",
  clean: util.types.toString,
  comments:
    "Optional. The maximum staleness of data that could be returned when the table (or stale MV) is queried. Staleness encoded as a string encoding of sql IntervalValue type.",
  example: "INTERVAL 1 DAY",
  placeholder: "Enter max staleness",
  required: false,
});

const view = input({
  label: "View",
  type: "string",
  clean: cleanString,
  comments:
    "Optional. Specifies the view that determines which table information is returned. By default, basic table information and storage statistics (STORAGE_STATS) are returned. One of TABLE_METADATA_VIEW_UNSPECIFIED / BASIC / STORAGE_STATS / FULL",
  example: "FULL",
  placeholder: "Enter view type",
  required: false,
});

const schema = input({
  label: "Schema",
  type: "code",
  language: "json",
  comments:
    "Optional. Describes the schema of this table. See [TableSchema](https://cloud.google.com/bigquery/docs/reference/rest/v2/tables#tableschema).",
  example: JSON.stringify({
    fields: [
      { name: "id", type: "INTEGER", mode: "REQUIRED" },
      { name: "name", type: "STRING", mode: "NULLABLE" },
    ],
  }),
  clean: jsonInputClean,
  required: false,
});

const timePartitioning = input({
  label: "Time Partitioning",
  type: "code",
  language: "json",
  comments: "If specified, configures time-based partitioning for this table.",
  example: JSON.stringify({
    type: "string",
    expirationMs: "string",
    field: "string",
    requirePartitionFilter: false,
  }),
  clean: jsonInputClean,
  required: false,
});

const rangePartitioning = input({
  label: "Range Partitioning",
  type: "code",
  language: "json",
  comments: "If specified, configures range partitioning for this table.",
  example: JSON.stringify({
    field: "string",
    range: {
      start: "string",
      end: "string",
      interval: "string",
    },
  }),
  clean: jsonInputClean,
  required: false,
});

const clustering = input({
  label: "Clustering",
  type: "code",
  language: "json",
  comments:
    "Clustering specification for the table. Must be specified with time-based partitioning, data in the table will be first partitioned and subsequently clustered.",
  example: JSON.stringify({
    fields: ["string", "string", "string"],
  }),
  clean: jsonInputClean,
  required: false,
});

const tableReference = input({
  label: "Table Reference",
  type: "code",
  language: "json",
  comments: "A reference that identifies the table.",
  example: JSON.stringify({
    projectId: "string",
    datasetId: "string",
    tableId: "string",
  }),
  clean: jsonInputClean,
  required: true,
});

const tableView = input({
  label: "View",
  type: "code",
  language: "json",
  comments: "Optional. The view definition.",
  example: JSON.stringify({
    query: "string",
    userDefinedFunctionResources: [
      {
        resourceUri: "string",
        inlineCode: "string",
      },
    ],
    useLegacySql: false,
  }),
  clean: jsonInputClean,
  required: false,
});

const materializedView = input({
  label: "Materialized View",
  type: "code",
  language: "json",
  comments: "Optional. The materialized view definition.",
  example: JSON.stringify({
    refreshWatermark: "string",
    lastRefreshStatus: {
      reason: "string",
      location: "string",
      debugInfo: "string",
      message: "string",
    },
  }),
  clean: jsonInputClean,
  required: false,
});

const externalDataConfiguration = input({
  label: "External Data Configuration",
  type: "code",
  language: "json",
  comments:
    "Optional. Describes the data format, location, and other properties of a table stored outside of BigQuery. See [ExternalDataConfiguration](https://cloud.google.com/bigquery/docs/reference/rest/v2/tables#externaldataconfiguration).",
  example: JSON.stringify({
    sourceFormat: "CSV",
    sourceUris: ["gs://bucket/data.csv"],
    csvOptions: { skipLeadingRows: "1" },
  }),
  clean: jsonInputClean,
  required: false,
});

export const tableAdditionalFields = structuredObjectInput({
  label: "Additional Fields",
  required: false,
  comments:
    "Optional table properties such as schema, partitioning, clustering, encryption, and view definitions.",
  inputs: {
    kind,
    friendlyName,
    description,
    labels,
    schema,
    timePartitioning,
    rangePartitioning,
    clustering,
    requirePartitionFilter,
    expirationTime,
    view: tableView,
    materializedView,
    externalDataConfiguration,
    encryptionConfiguration,
    defaultCollation,
    defaultRoundingMode,
    maxStaleness,
  },
});

export const createTableInputs = {
  connectionInput,
  tableReference,
  datasetId: input({
    ...datasetId,
    required: true,
    comments: "Dataset ID of the table to update.",
  }),
  projectId: input({
    ...projectId,
    required: true,
    comments: "Project ID of the table to update.",
  }),
  additionalFields: tableAdditionalFields,
};

export const deleteTableInputs = {
  connectionInput,
  datasetId: input({
    ...datasetId,
    required: true,
    comments: "Dataset ID of the table to delete.",
  }),
  projectId: input({
    ...projectId,
    required: true,
    comments: "Project ID of the table to delete.",
  }),
  tableId: input({
    ...tableId,
    required: true,
    comments: "Table ID of the table to delete.",
  }),
};

export const getTableInputs = {
  connectionInput,
  projectId: input({
    ...projectId,
    required: true,
    comments: "Project ID of the requested table.",
  }),
  datasetId: input({
    ...datasetId,
    required: true,
    comments: "Dataset ID of the requested table.",
  }),
  tableId: input({
    ...tableId,
    required: true,
    comments: "Table ID of the requested table.",
  }),
  selectedFields,
  view,
};

export const listTablesInputs = {
  connectionInput,
  projectId: input({
    ...projectId,
    required: true,
    comments: "Project ID of the tables to list.",
  }),
  datasetId: input({
    ...datasetId,
    required: true,
    comments: "Dataset ID of the tables to list.",
  }),
  fetchAll,
  pagination: tableListPaginationFields,
};

export const patchTableInputs = {
  connectionInput,
  datasetId: input({
    ...datasetId,
    required: true,
    comments: "Dataset ID of the table to patch.",
  }),
  projectId: input({
    ...projectId,
    required: true,
    comments: "Project ID of the table to patch.",
  }),
  tableId: input({
    ...tableId,
    required: true,
    comments: "Table ID of the table to patch.",
  }),
  tableReference,
  additionalFields: tableAdditionalFields,
};

export const updateTableInputs = {
  connectionInput,
  datasetId: input({
    ...datasetId,
    required: true,
    comments: "Dataset ID of the table to update.",
  }),
  projectId: input({
    ...projectId,
    required: true,
    comments: "Project ID of the table to update.",
  }),
  tableId: input({
    ...tableId,
    required: true,
    comments: "Table ID of the table to update.",
  }),
  tableReference,
  additionalFields: tableAdditionalFields,
};
