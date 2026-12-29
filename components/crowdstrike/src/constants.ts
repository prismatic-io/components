import type { PageCursor } from "./types";

export const REGION_CHOICES = [
  { label: "US-1 (api.crowdstrike.com)", value: "https://api.crowdstrike.com" },
  {
    label: "US-2 (api.us-2.crowdstrike.com)",
    value: "https://api.us-2.crowdstrike.com",
  },
  {
    label: "US-3 (api.us-3.crowdstrike.com)",
    value: "https://api.us-3.crowdstrike.com",
  },
  {
    label: "EU-1 (api.eu-1.crowdstrike.com)",
    value: "https://api.eu-1.crowdstrike.com",
  },
  {
    label: "US-GOV-1 (api.laggar.gcw.crowdstrike.com)",
    value: "https://api.laggar.gcw.crowdstrike.com",
  },
  {
    label: "US-GOV-2 (api.us-gov-2.crowdstrike.mil)",
    value: "https://api.us-gov-2.crowdstrike.mil",
  },
];

export const TOKEN_PATH = "/oauth2/token";

export const TOKEN_URL_CHOICES = REGION_CHOICES.map(({ label, value }) => ({
  label,
  value: `${value}${TOKEN_PATH}`,
}));

export const MAX_PAGE_SIZE = 500;

export const MAX_DATA_SOURCE_ENTRIES = 5000;

export const MAX_PAGES = 200;

export const HYDRATE_BATCH_SIZE = 100;

export const GROUPING_TAG_PREFIX = "FalconGroupingTags/";

export const FALCON_HOST_ACTION_NAME = {
  CONTAIN: "contain",
  LIFT_CONTAINMENT: "lift_containment",
  HIDE_HOST: "hide_host",
  UNHIDE_HOST: "unhide_host",
} as const;
export type FalconHostActionName =
  (typeof FALCON_HOST_ACTION_NAME)[keyof typeof FALCON_HOST_ACTION_NAME];

export const FALCON_ENTITIES_BODY_KEY = {
  IDS: "ids",
  COMPOSITE_IDS: "composite_ids",
} as const;
export type FalconEntitiesBodyKey =
  (typeof FALCON_ENTITIES_BODY_KEY)[keyof typeof FALCON_ENTITIES_BODY_KEY];

export const HOST_GROUP_TYPE = {
  STATIC: "static",
  DYNAMIC: "dynamic",
} as const;

export const LOOK_BACK_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export const SEVERITY_REQUIRED_ACTIONS = ["detect", "prevent", "prevent_no_ui"];

export const IOC_NOT_OBSERVED_MESSAGE = "resource not found";

export const MAX_DATA_SOURCE_PAGES = MAX_DATA_SOURCE_ENTRIES / MAX_PAGE_SIZE;

export const AFTER_PAGE_CURSOR: PageCursor = { param: "after", field: "after" };

export const DEVICE_PAGE_CURSOR: PageCursor = {
  param: "offset",
  field: "next",
};

export const MAX_BATCHED_PAGE_SIZE = 200;

export const DEFAULT_RECORDS_PER_POLL = 100;

export const POLLING_BATCH_SIZE = 50;

export const WATERMARK_SKEW_MARGIN_MS = 2 * 60 * 1000;

export const MAX_ALERTS_QUERY_LIMIT = 10000;

export const ALERTS_QUERY_WINDOW = 10000;

export const ASCENDING_SORT_SUFFIX = "|asc";

export const MAX_TIE_GROUP_SIZE = MAX_ALERTS_QUERY_LIMIT;

export const ALERTS_ENTITIES_ALERTS_V2 = "/alerts/entities/alerts/v2";
export const ALERTS_ENTITIES_ALERTS_V3 = "/alerts/entities/alerts/v3";
export const ALERTS_QUERIES_ALERTS_V2 = "/alerts/queries/alerts/v2";
export const DEVICES_COMBINED_DEVICES_V1 = "/devices/combined/devices/v1";
export const DEVICES_COMBINED_HOST_GROUP_MEMBERS_V1 =
  "/devices/combined/host-group-members/v1";
export const DEVICES_COMBINED_HOST_GROUPS_V1 =
  "/devices/combined/host-groups/v1";
export const DEVICES_ENTITIES_DEVICES_ACTIONS_V2 =
  "/devices/entities/devices-actions/v2";
export const DEVICES_ENTITIES_DEVICES_TAGS_V1 =
  "/devices/entities/devices/tags/v1";
export const DEVICES_ENTITIES_DEVICES_V2 = "/devices/entities/devices/v2";
export const DEVICES_ENTITIES_HOST_GROUP_ACTIONS_V1 =
  "/devices/entities/host-group-actions/v1";
export const DEVICES_ENTITIES_HOST_GROUPS_V1 =
  "/devices/entities/host-groups/v1";
export const DEVICES_ENTITIES_ONLINE_STATE_V1 =
  "/devices/entities/online-state/v1";
export const DEVICES_QUERIES_DEVICES_V1 = "/devices/queries/devices/v1";
export const ENTITIES_DEVICES_V2 = "/entities/devices/v2";
export const INTEL_COMBINED_ACTORS_V1 = "/intel/combined/actors/v1";
export const INTEL_COMBINED_INDICATORS_V1 = "/intel/combined/indicators/v1";
export const INTEL_COMBINED_REPORTS_V1 = "/intel/combined/reports/v1";
export const IOCS_AGGREGATES_INDICATORS_DEVICE_COUNT_V1 =
  "/iocs/aggregates/indicators/device-count/v1";
export const IOCS_COMBINED_INDICATOR_V1 = "/iocs/combined/indicator/v1";
export const IOCS_ENTITIES_INDICATORS_V1 = "/iocs/entities/indicators/v1";
export const IOCS_QUERIES_IOC_TYPES_V1 = "/iocs/queries/ioc-types/v1";
export const IOCS_QUERIES_PLATFORMS_V1 = "/iocs/queries/platforms/v1";
export const IOCS_QUERIES_SEVERITIES_V1 = "/iocs/queries/severities/v1";
export const REAL_TIME_RESPONSE_ENTITIES_COMMAND_V1 =
  "/real-time-response/entities/command/v1";
export const REAL_TIME_RESPONSE_ENTITIES_FILE_V2 =
  "/real-time-response/entities/file/v2";
export const REAL_TIME_RESPONSE_ENTITIES_SESSIONS_V1 =
  "/real-time-response/entities/sessions/v1";
export const SPOTLIGHT_COMBINED_VULNERABILITIES_V1 =
  "/spotlight/combined/vulnerabilities/v1";
export const SPOTLIGHT_ENTITIES_REMEDIATIONS_V2 =
  "/spotlight/entities/remediations/v2";
export const SPOTLIGHT_ENTITIES_VULNERABILITIES_V2 =
  "/spotlight/entities/vulnerabilities/v2";
