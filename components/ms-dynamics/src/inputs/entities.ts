import { input, type KeyValuePair, structuredObjectInput, util } from "@prismatic-io/spectral";
import { batchActionsDefault, batchActionsExample } from "../constants";
import {
  parseBatchedActions,
  toDynamicValues,
  toFilteredStringList,
  toOptionalNumber,
  toOptionalString,
} from "../util";
import {
  connectionInput,
  defaultSelectedRecordTypes,
  entityId,
  entityType,
  expandPropertyNames,
  fetchAll,
  fieldNames,
  filterExpression,
  includeAllCustomRecordTypes,
  includeOnlyTopLevelRecordTypes,
  nextPageId,
  recordTypeFilter,
} from "./common";

const dynamicValuesInput = input({
  label: "Dynamic Values",
  type: "data",
  required: false,
  comments:
    "An object of field names and values, usually a reference to a previous step's output, used as the record body. Entries in Field Value override matching keys here.",
  clean: toDynamicValues,
});

const fieldValues = input({
  label: "Field Value",
  placeholder: "Enter field value",
  type: "string",
  collection: "keyvaluelist",
  required: false,
  comments: "The names of the fields and their values to use when creating/updating a record.",
  clean: (rawValue) => util.types.keyValPairListToObject(rawValue as KeyValuePair<unknown>[]),
});

const recordsPerPage = input({
  label: "Records Per Page",
  placeholder: "Enter records per page",
  type: "string",
  required: true,
  default: "100",
  comments: "The number of records to retrieve per page. Maximum: 5000.",
  example: "100",
  clean: util.types.toNumber,
});

const orderByFieldNames = input({
  label: "Order By Field Name",
  placeholder: "Enter order-by field name",
  type: "string",
  collection: "valuelist",
  required: false,
  comments:
    "The OData $orderby fields. Suffix with 'desc' for descending order, e.g., 'createdon desc'.",
  clean: toFilteredStringList,
});

const lookupField = input({
  label: "Use Logical Name for Lookup",
  required: false,
  default: "true",
  type: "boolean",
  comments:
    "When true, looks up the entity by its logical name (e.g., 'account'). When false, looks up by entity set name.",
  example: "true",
  clean: util.types.toBool,
});

export const includeCustom = input({
  label: "Include Custom Entities",
  type: "boolean",
  default: "true",
  required: false,
  comments: "When true, includes custom entities in the result.",
  clean: util.types.toBool,
});

export const includeOnlyTopLevel = input({
  label: "Top Level Only",
  type: "boolean",
  default: "false",
  required: false,
  comments: "When true, includes only top-level entities and excludes child entities.",
  clean: util.types.toBool,
});

export const includeDetails = input({
  label: "Include Entity Details",
  type: "boolean",
  default: "false",
  required: false,
  comments:
    "When true, includes additional metadata such as description, ownership type, and validity flags.",
  clean: util.types.toBool,
});

const maxPageSizeInput = input({
  label: "Max Page Size",
  placeholder: "Enter max page size",
  type: "string",
  required: false,
  default: "5000",
  comments: "Maximum number of entities to return per page (1-5000).",
  example: "100",
  clean: toOptionalNumber,
});

const nextLinkInput = input({
  label: "Next Link",
  placeholder: "Enter @odata.nextLink URL",
  type: "string",
  required: false,
  comments: "The @odata.nextLink URL from a previous response to get the next page of results.",
  clean: toOptionalString,
});

const listEntitiesPagination = structuredObjectInput({
  label: "Pagination",
  comments: "Max page size and next-link controls for paging through results.",
  inputs: {
    maxPageSize: maxPageSizeInput,
    nextLink: nextLinkInput,
  },
});

const batchActionsInput = input({
  label: "Batch Actions",
  placeholder: "Enter batch actions JSON array",
  comments:
    "A list of up to 1000 create, update or delete actions to perform. Each action must have a 'collection' and an 'action' (create, update or delete). Create or update actions must also have 'data' and can include a boolean 'returnRepresentation' which determines if the full record should be returned after being created or updated. Update or delete actions must also have an entity key. Any action can include a 'reference' string, which is returned with that action's result when Continue On Error is true.",
  required: true,
  type: "code",
  language: "json",
  clean: parseBatchedActions,
  example: JSON.stringify(batchActionsExample, null, 2),
  default: JSON.stringify(batchActionsDefault, null, 2),
});

const continueOnError = input({
  label: "Continue On Error",
  type: "boolean",
  default: "false",
  required: false,
  comments:
    "When true, each operation runs independently and the batch continues past failures, returning one result per operation with its index, reference, action, collection, success, id, record and error. A create that returns the full record has its ID inside record, and id is null. When false, all operations run as a single transaction: if any operation fails, every operation is rolled back and the action fails.",
  clean: util.types.toBool,
});

export const getEntitiesMetaDataInputs = {
  connection: connectionInput,
  defaultSelectedRecordTypes,
  recordTypeFilter,
  includeAllCustomRecordTypes,
  includeOnlyTopLevelRecordTypes,
};

export const getEntityMetaDataInputs = {
  connection: connectionInput,
  entityType,
  lookupField,
};

export const queryEntitiesInputs = {
  connection: connectionInput,
  entityType,
  fieldNames,
  fetchAll,
  recordsPerPage,
  nextPageId,
  filterExpression,
  orderByFieldNames,
  expandPropertyNames,
};

export const getEntityInputs = {
  connection: connectionInput,
  entityType,
  entityId,
  fieldNames: {
    ...fieldNames,
    required: false,
    comments: `${fieldNames.comments} Leave empty to return all fields.`,
  },
  expandPropertyNames,
};

export const createEntityInputs = {
  connection: connectionInput,
  entityType,
  dynamicValues: dynamicValuesInput,
  fieldValues,
};

export const updateEntityInputs = {
  connection: connectionInput,
  entityType,
  entityId,
  fieldValues,
  dynamicValues: dynamicValuesInput,
};

export const deleteEntityInputs = {
  connection: connectionInput,
  entityType,
  entityId,
};

export const upsertEntityInputs = {
  connection: connectionInput,
  entityType,
  entityId,
  fieldValues,
  dynamicValues: dynamicValuesInput,
};

export const batchEntityActionsInputs = {
  connection: connectionInput,
  actions: batchActionsInput,
  continueOnError,
};

export const listEntitiesActionInputs = {
  connection: connectionInput,
  includeCustom,
  includeOnlyTopLevel,
  includeDetails,
};

export const listEntitiesInputs = {
  connection: connectionInput,
  fetchAll,
  pagination: listEntitiesPagination,
};
