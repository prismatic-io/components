export enum ResourceState {
  SYNC = "sync",
  EXISTS = "exists",
  NOT_EXISTS = "not_exists",
  RESYNC = "resync",
}

export const MAX_BATCHED_PAGE_SIZE = 50;

export const UNKNOWN_CHANGE_TYPE = "unknown";

export const WATCH_LIFETIME_MS = 7 * 24 * 60 * 60 * 1000;

export const CREATED_THRESHOLD_MS = 1000;

export const SYNC_TOKEN_STATE_SUFFIX = "_syncToken";

export const LAST_LIST_STATE_SUFFIX = "_lastListExecutedAt";

export const PUSH_NOTIFICATIONS_BRANCH = "Push Notifications";

export const LOG_MESSAGES_BRANCH = "Log Messages";

export const NO_WATCH_STORED_MESSAGE =
  "No Google Calendar watch is stored for this flow. In the designer, open the trigger's Test tab and use listening mode, or deploy the instance, so the watch is created.";

export const WATCH_MISMATCH_MESSAGE =
  "Unauthorized webhook call: the request's channel or resource ID does not match the Google Calendar watch stored for this flow. Requests are accepted only from the watch this flow created.";

export const MAX_PAGE_SIZE = 250;

export const CALENDAR_DELETED_MESSAGE = "Calendar deleted successfully.";
