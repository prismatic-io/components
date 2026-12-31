export const MY_DRIVE = "my-drive";

export const MY_DRIVE_LABEL = "My Drive";

export const LIST_CHANGES_STATE_KEY_PREFIX = "google-drive-list-changes-page-token";

export const ALL_FIELDS = "*";

export const FILE_DELETED_MESSAGE = "File deleted successfully.";

export const WEBHOOK_DELETED_MESSAGE = "Webhook deleted successfully.";

export const TRASH_EMPTIED_MESSAGE = "Trash emptied successfully.";

export const REJECTED_REQUEST_STATUSES = ["400", "500"];

export const FOLDER_MIME_TYPE = "application/vnd.google-apps.folder";

export const FOLDER_QUERY = `mimeType='${FOLDER_MIME_TYPE}'`;

export const SHARED_DRIVE_PARAMS = { supportsAllDrives: true } as const;

export const DRIVES_PAGE_SIZE = 100;

export const CHANGES_PAGE_SIZE = 1000;

export const CHANGE_LIST_KIND = "drive#changeList";

export const STAGGER_EVERY_N_CHUNKS = 10;

export const DRIVE_CHANGE_KIND = "drive#change";

export const CHANGE_TYPE_FILE = "file";

export const WEBHOOK_CHANNEL_TYPE = "web_hook";

export const DEFAULT_BATCH_SIZE = 50;

export const FIRST_RUN_LOG_MESSAGE =
  "First time running. Subsequent runs will show changes that occurred since the previous run.";

export const BACKFILL_FILE_FIELDS = "nextPageToken, files(id, name, mimeType, kind, modifiedTime)";

export const ACTIVITY_SYNC_HANDOFF_KEY_PREFIX = "google-drive-activity-sync-handoff";

export const INITIAL_SYNC_COMPLETED_KEY_PREFIX = "google-drive-initial-sync-completed";

export const NEWEST_FILES_DEFAULT = 100;

export const DATA_SOURCE_TIME_BUDGET_MS = 20_000;

export const DRIVE_FANOUT_CONCURRENCY = 5;

export const PICKER_PAGE_SIZE = 1000;

export const PICKER_FILE_FIELDS = "nextPageToken,files(id,name)";
export const PICKER_DRIVE_FIELDS = "nextPageToken,drives(id,name)";

export const PICKER_FILE_FIELDS_WITH_MODIFIED = "nextPageToken,files(id,name,modifiedTime)";

export const FOLDER_TREE_FIELDS = "nextPageToken,files(id)";

export const FOLDERS_PER_QUERY = 40;

export const FOLDER_TREE_CONCURRENCY = 5;
