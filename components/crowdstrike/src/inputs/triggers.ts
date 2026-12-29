import { input, util } from "@prismatic-io/spectral";
import {
  lookBackDateClean,
  recordsPerPollClean,
  toOptionalString,
} from "../utils";
import { includeHidden } from "./alerts";
import { connection } from "./common";

const lookBackDate = input({
  label: "Look-back Date",
  placeholder: "Enter look-back date (YYYY-MM-DD)",
  type: "string",
  required: false,
  comments:
    "The date the initial sync starts from, in YYYY-MM-DD format. Cannot be a future date. Leave empty to start from the first recurrence with no backfill. When set, the initial sync seeds each record modified on or after this date once, ignoring the visibility filters.",
  example: "2026-01-01",
  clean: lookBackDateClean,
});

const recordsPerPoll = input({
  label: "Records Per Poll",
  type: "string",
  required: false,
  default: "100",
  comments:
    "The maximum number of records fetched per execution, from 1 to 10000. Records already emitted at the previous watermark are excluded after the fetch, so an execution can yield fewer than this. Records beyond it are picked up by the next execution.",
  clean: recordsPerPollClean,
  placeholder: "Enter a number of records",
  example: "100",
});

const triggerFilter = input({
  label: "Filter",
  type: "string",
  required: false,
  comments:
    "An additional FQL expression combined with the timestamp watermark, narrowing which records are emitted.",
  clean: toOptionalString,
  placeholder: "Enter an FQL filter expression",
  example: "severity:>=70",
});

const showNewRecords = input({
  label: "Show New Records",
  type: "boolean",
  required: false,
  default: "true",
  comments:
    "When enabled, records created since the previous execution are included in the trigger output.",
  clean: util.types.toBool,
});

const showUpdatedRecords = input({
  label: "Show Updated Records",
  type: "boolean",
  required: false,
  default: "true",
  comments:
    "When enabled, records that already existed and were modified since the previous execution are included in the trigger output.",
  clean: util.types.toBool,
});

export const newOrUpdatedAlertsInputs = {
  connection,
  lookBackDate,
  filter: triggerFilter,
  includeHidden,
  showNewRecords,
  showUpdatedRecords,
  recordsPerPoll,
};
