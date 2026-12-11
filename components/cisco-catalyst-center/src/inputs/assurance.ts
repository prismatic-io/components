import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { IssuePriority, IssueStatus } from "../constants";
import { cleanString } from "../utils";
import { connection, endTime, siteId, startTime, timestamp } from "./common";

const issueDeviceId = input({
  label: "Device ID",
  type: "string",
  required: false,
  comments: "Return only issues raised against this device UUID.",
  placeholder: "Enter device ID",
  example: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
  clean: cleanString,
  dataSource: "selectNetworkDevice",
});

const issueSiteId = {
  ...siteId,
  required: false,
  comments: "Return only issues raised at this site UUID.",
  clean: cleanString,
};

const filters = structuredObjectInput({
  label: "Filters",
  comments:
    "Optional filters applied to the query. Fields left blank are not sent.",
  inputs: {
    startTime,
    endTime,
    macAddress: input({
      label: "Client MAC Address",
      type: "string",
      required: false,
      comments:
        "Return only issues raised against this client device, in xx:xx:xx:xx:xx:xx form.",
      placeholder: "Enter client MAC address",
      example: "f8:7b:20:67:62:80",
      clean: cleanString,
    }),
    priority: input({
      label: "Priority",
      type: "string",
      required: false,
      comments:
        "Return only issues at this priority. Catalyst Center accepts this only when neither a device ID nor a client MAC address is supplied.",
      clean: cleanString,
      model: [
        { label: "P1", value: IssuePriority.P1 },
        { label: "P2", value: IssuePriority.P2 },
        { label: "P3", value: IssuePriority.P3 },
        { label: "P4", value: IssuePriority.P4 },
      ],
    }),
    issueStatus: input({
      label: "Issue Status",
      type: "string",
      required: false,
      comments: "Return only issues in this state.",
      clean: cleanString,
      model: [
        { label: "Active", value: IssueStatus.Active },
        { label: "Ignored", value: IssueStatus.Ignored },
        { label: "Resolved", value: IssueStatus.Resolved },
      ],
    }),
    aiDriven: input({
      label: "AI Driven",
      type: "string",
      required: false,
      comments:
        "Return only AI driven issues, or only issues that are not AI driven. Catalyst Center accepts this only when neither a device ID nor a client MAC address is supplied.",
      clean: cleanString,
      model: [
        { label: "Yes", value: "YES" },
        { label: "No", value: "NO" },
      ],
    }),
  },
});

const enrichmentEntityType = input({
  label: "Entity Type",
  type: "string",
  required: true,
  comments:
    "The kind of identifier supplied in Entity Value. Catalyst Center reads this from the entity_type request header rather than a query parameter.",
  clean: util.types.toString,
  model: [
    { label: "Issue ID", value: "issue_id" },
    { label: "MAC Address", value: "mac_address" },
  ],
});

const enrichmentEntityValue = input({
  label: "Entity Value",
  type: "string",
  required: true,
  comments:
    "The identifier to look the issue up by, matching the selected entity type. Catalyst Center reads this from the entity_value request header.",
  placeholder: "Enter entity value",
  example: "f8:7b:20:67:62:80",
  clean: util.types.toString,
});

export const listIssuesInputs = {
  connection,
  siteId: issueSiteId,
  deviceId: issueDeviceId,
  filters,
};

export const getIssueEnrichmentDetailsInputs = {
  connection,
  entityType: enrichmentEntityType,
  entityValue: enrichmentEntityValue,
};

export const getNetworkHealthInputs = {
  connection,
  timestamp,
};
