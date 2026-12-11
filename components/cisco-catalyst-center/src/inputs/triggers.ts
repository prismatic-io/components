import { input } from "@prismatic-io/spectral";
import {
  AssuranceIssueStatus,
  IssuePriority,
  WEBHOOK_SECRET_HEADER,
} from "../constants";
import { cleanString, lookBackDateClean } from "../utils";
import { connection, siteId } from "./common";

const secretHeaderName = input({
  label: "Secret Header Name",
  type: "string",
  required: false,
  comments:
    "The name of the custom header Catalyst Center sends with each webhook. Configure the same header on the webhook destination in Catalyst Center under Platform, Developer Toolkit, Event Notifications.",
  placeholder: "Enter header name",
  example: WEBHOOK_SECRET_HEADER,
  default: WEBHOOK_SECRET_HEADER,
  clean: cleanString,
});

const secretValue = input({
  label: "Secret Value",
  type: "password",
  required: false,
  comments:
    "The value the secret header must carry for the request to be accepted. Catalyst Center does not sign webhook payloads, so this shared secret is the only way to confirm a request came from the appliance. Leave both fields blank to accept every request, which is appropriate only when the webhook URL is otherwise protected.",
  placeholder: "Enter secret value",
  example: "s3cur3-w3bh00k-t0k3n",
  clean: cleanString,
});

const pollPriority = input({
  label: "Priority",
  type: "string",
  required: false,
  comments: "Emit only issues at this priority.",
  clean: cleanString,
  model: [
    { label: "P1", value: IssuePriority.P1 },
    { label: "P2", value: IssuePriority.P2 },
    { label: "P3", value: IssuePriority.P3 },
    { label: "P4", value: IssuePriority.P4 },
  ],
});

const pollIssueStatus = input({
  label: "Issue Status",
  type: "string",
  required: false,
  comments: "Emit only issues in this state.",
  clean: cleanString,
  default: AssuranceIssueStatus.Active,
  model: [
    { label: "Active", value: AssuranceIssueStatus.Active },
    { label: "Ignored", value: AssuranceIssueStatus.Ignored },
    { label: "Resolved", value: AssuranceIssueStatus.Resolved },
  ],
});

const pollSiteId = {
  ...siteId,
  required: false,
  comments: "Emit only issues raised at this site UUID.",
  clean: cleanString,
};

const lookBackDate = input({
  label: "Look-back Date",
  placeholder: "Enter look-back date (YYYY-MM-DD)",
  type: "string",
  required: false,
  comments:
    "The date the initial sync starts from, in YYYY-MM-DD format. Cannot be a future date. Leave empty to start from the first recurrence with no backfill. When set, the initial sync seeds each issue that first occurred on or after this date once.",
  example: "2026-01-01",
  clean: lookBackDateClean,
});

export const catalystCenterWebhookInputs = {
  secretHeaderName,
  secretValue,
};

export const pollIssuesInputs = {
  connection,
  lookBackDate,
  pollSiteId,
  pollPriority,
  pollIssueStatus,
};
