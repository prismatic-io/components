import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { toOptionalString, toStringList } from "../utils";
import { connection, cursorPagination, fetchAll, filter, sort } from "./common";

const iocIds = input({
  label: "Indicator IDs",
  type: "string",
  required: true,
  collection: "valuelist",
  comments: "The identifiers of the custom indicators to operate on.",
  clean: toStringList,
  placeholder: "Enter an indicator ID",
  example: "0123456789abcdef0123456789abcdef",
});

const iocType = input({
  label: "Type",
  type: "string",
  required: true,
  comments: "The kind of artifact the indicator matches on.",
  clean: util.types.toString,
  placeholder: "Select an indicator type",
  example: "sha256",
  dataSource: "selectIocType",
});

const iocValue = input({
  label: "Value",
  type: "string",
  required: true,
  comments:
    "The artifact to match. Its format must correspond to the selected type, such as a 64 character digest for sha256.",
  clean: util.types.toString,
  placeholder: "Enter an indicator value",
  example: "b5bb9d8014a0f9b1d61e21e796d78dccdf1352f23cd32812f4850b878ae4944c",
});

const iocAction = input({
  label: "Action",
  type: "string",
  required: true,
  default: "detect",
  model: [
    { label: "No Action", value: "no_action" },
    { label: "Allow", value: "allow" },
    { label: "Detect", value: "detect" },
    { label: "Prevent", value: "prevent" },
    { label: "Prevent No UI", value: "prevent_no_ui" },
  ],
  comments:
    "What the sensor does when the indicator matches. Detect, Prevent, and Prevent No UI require a severity.",
  clean: util.types.toString,
  placeholder: "Select an action",
  example: "detect",
});

const iocSeverity = input({
  label: "Severity",
  type: "string",
  required: false,
  comments:
    "The severity recorded on matches. Required when the action is Detect, Prevent, or Prevent No UI.",
  clean: toOptionalString,
  placeholder: "Select a severity",
  example: "high",
  dataSource: "selectIocSeverity",
});

const iocPlatforms = input({
  label: "Platforms",
  type: "string",
  required: true,
  collection: "valuelist",
  comments: "The operating systems the indicator applies to.",
  clean: toStringList,
  placeholder: "Select a platform",
  example: "windows",
  dataSource: "selectIocPlatform",
});

const iocDescription = input({
  label: "Description",
  type: "string",
  required: false,
  comments: "A description explaining why the indicator exists.",
  clean: toOptionalString,
  placeholder: "Enter a description",
  example: "Hash observed in a phishing campaign targeting the finance team",
});

const iocFilename = input({
  label: "Filename",
  type: "string",
  required: false,
  comments: "A filename recorded alongside the indicator for analyst context.",
  clean: toOptionalString,
  placeholder: "Enter a filename",
  example: "invoice.doc",
});

const iocHostGroups = input({
  label: "Host Groups",
  type: "string",
  required: false,
  collection: "valuelist",
  comments:
    "The host groups the indicator is restricted to. Select them from the list, or enter group IDs. Required when Apply Globally is false, and ignored when it is true.",
  clean: toStringList,
  placeholder: "Select a host group",
  example: "0123456789abcdef0123456789abcdef",
  dataSource: "selectHostGroup",
});

const applyGlobally = input({
  label: "Apply Globally",
  type: "boolean",
  required: false,
  default: "true",
  comments:
    "When true, the indicator applies to every host in the tenant. Set to false to restrict it to the selected host groups.",
  clean: util.types.toBool,
});

const iocExpiration = input({
  label: "Expiration",
  type: "string",
  required: false,
  comments:
    "An RFC 3339 timestamp after which the indicator stops matching. Omit for an indicator that never expires.",
  clean: toOptionalString,
  placeholder: "Enter an expiration timestamp (RFC 3339)",
  example: "2026-12-31T23:59:59Z",
});

const iocComment = input({
  label: "Comment",
  type: "string",
  required: false,
  comments: "An audit comment recorded against the change.",
  clean: toOptionalString,
  placeholder: "Enter a comment",
  example: "Added from the threat intelligence feed",
});

const retrodetects = input({
  label: "Run Retroactive Detections",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, evaluates the indicator against historical telemetry as well as future activity.",
  clean: util.types.toBool,
});

const ignoreWarnings = input({
  label: "Ignore Warnings",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, accepts indicators that the API flags as risky, such as a hash belonging to a common system file.",
  clean: util.types.toBool,
});

const iocRequestOptions = structuredObjectInput({
  label: "Request Options",
  comments:
    "An audit comment and request-level flags applied alongside the change.",
  inputs: {
    comment: iocComment,
    retrodetects,
    ignoreWarnings,
  },
});

export const createIocInputs = {
  connection,
  type: iocType,
  value: iocValue,
  platforms: iocPlatforms,
  action: iocAction,
  severity: iocSeverity,
  description: iocDescription,
  filename: iocFilename,
  applyGlobally,
  hostGroups: iocHostGroups,
  expiration: iocExpiration,
  requestOptions: iocRequestOptions,
};

export const deleteIocInputs = { connection, iocIds, comment: iocComment };

export const getIocInputs = { connection, iocIds };

export const getIocDeviceCountInputs = {
  connection,
  type: iocType,
  value: iocValue,
};

export const listIocsInputs = {
  connection,
  fetchAll,
  filter: { ...filter, example: "type:'sha256'+action:'detect'" },
  pagination: cursorPagination,
  sort: { ...sort, example: "modified_on.desc" },
};

export const updateIocInputs = {
  connection,
  iocIds,
  action: {
    ...iocAction,
    required: false,
    default: undefined,
    clean: toOptionalString,
    comments:
      "What the sensor does when the indicator matches. Leave empty to keep the current action. Detect, Prevent, and Prevent No UI require a severity.",
  },
  severity: iocSeverity,
  description: iocDescription,
  expiration: iocExpiration,
  requestOptions: iocRequestOptions,
};
