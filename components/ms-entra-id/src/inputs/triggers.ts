import { input } from "@prismatic-io/spectral";
import { cleanChangeType, toOptionalString } from "../util";
import { connection, expirationDateTime } from "./common";

const changeType = input({
  label: "Change Type",
  type: "string",
  collection: "valuelist",
  model: [
    { label: "Created / Updated / Soft Deleted", value: "updated" },
    { label: "Permanently Deleted", value: "deleted" },
  ],
  required: true,
  comments:
    "The type of change on the subscribed resource that triggers a notification. 'Created / Updated / Soft Deleted' covers created, updated, and soft-deleted events. 'Permanently Deleted' covers permanent deletion.",
  example: "updated",
  clean: cleanChangeType,
});

const expirationTriggerDateTime = input({
  ...expirationDateTime,
  required: false,
  clean: toOptionalString,
  comments:
    "The date and time when the trigger subscription expires. If not specified, the subscription defaults to 29 days from the current date and time. Set a schedule on the trigger to renew the subscription before it expires. Each scheduled renewal extends the subscription to just under the 29-day maximum, regardless of this date. Format: ISO 8601 (e.g., 2016-11-20T18:23:45.9356913Z).",
});

export const userTriggerInputs = {
  connection,
  changeType,
  expirationTriggerDateTime,
};

export const groupTriggerInputs = {
  connection,
  changeType,
  expirationTriggerDateTime,
};

export const webhookInputs = {};
