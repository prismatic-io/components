export const DELETE_SUCCESS_MESSAGE = "Deleted successfully" as const;

export const VIDEO_RESOLUTION_VALUES: Record<string, string> = {
  "1280x720": "720p",
  "1920x1080": "1080p",
};

export const DEFAULT_IMAGE_COUNT = 1;

export const MAX_IMAGE_COUNT = 4;

export const SAFETY_SETTINGS_ERROR =
  "Safety Settings must be a JSON array of objects, each with a category and a threshold.";
