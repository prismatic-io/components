import { input, util } from "@prismatic-io/spectral";
import { toOptionalString, toStringList } from "../utils";
import { connection, fetchAll, filter, pagination, pipeSort } from "./common";
import { query } from "./threatIntel";

const alertIds = input({
  label: "Alert IDs",
  type: "string",
  required: true,
  collection: "valuelist",
  comments:
    "The composite identifiers of the alerts, returned as the `composite_id` field by List Alerts.",
  clean: toStringList,
  placeholder: "Enter an alert composite ID",
  example: "0123456789abcdef0123456789abcdef:ind:0123456789abcdef:1234567890",
});

const alertUpdateStatus = input({
  label: "Status",
  type: "string",
  required: false,
  model: [
    { label: "New", value: "new" },
    { label: "In Progress", value: "in_progress" },
    { label: "Closed", value: "closed" },
    { label: "Reopened", value: "reopened" },
  ],
  comments: "The triage status to set on the alerts.",
  clean: toOptionalString,
  placeholder: "Select a status",
  example: "in_progress",
});

const assignToUuid = input({
  label: "Assign To User UUID",
  type: "string",
  required: false,
  comments:
    "The UUID of the Falcon user to assign the alerts to. Ignored when Unassign is true. Leave empty to leave the assignment unchanged.",
  clean: toOptionalString,
  placeholder: "Enter a Falcon user UUID",
  example: "01234567-89ab-cdef-0123-456789abcdef",
});

const unassign = input({
  label: "Unassign",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, removes the current assignee from the alerts. Takes precedence over Assign To User UUID when both are supplied.",
  clean: util.types.toBool,
});

const addComment = input({
  label: "Comment",
  type: "string",
  required: false,
  comments: "A comment to record against the alerts alongside the update.",
  clean: toOptionalString,
  placeholder: "Enter a comment",
  example: "Triaged as a false positive by the SOC",
});

const showInUi = input({
  label: "Show In UI",
  type: "string",
  required: false,
  model: [
    { label: "Show", value: "true" },
    { label: "Hide", value: "false" },
  ],
  comments:
    "Controls whether the alerts are visible in the Falcon console. Leave empty to keep the current visibility.",
  clean: toOptionalString,
  placeholder: "Select a visibility",
  example: "true",
});

export const includeHidden = input({
  label: "Include Hidden",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, includes alerts that have been hidden from the console.",
  clean: util.types.toBool,
});

export const getAlertsInputs = { connection, alertIds };

export const listAlertsInputs = {
  connection,
  fetchAll: {
    ...fetchAll,
    comments:
      "When true, automatically fetches all pages of results using pagination. Stops at the first 10,000 alerts the query matches, which is as deep as Falcon pages alerts. The response's total reports the full count; narrow the filter to reach alerts past 10,000.",
  },
  filter: { ...filter, example: "status:'new'+severity:>=70" },
  query,
  pagination,
  sort: { ...pipeSort, example: "updated_timestamp|desc" },
  includeHidden,
};

export const updateAlertsInputs = {
  connection,
  alertIds,
  status: alertUpdateStatus,
  assignToUuid,
  unassign,
  comment: addComment,
  showInUi,
};
