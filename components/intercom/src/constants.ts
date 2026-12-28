export const PollResource = {
  CONTACTS: "contacts",
  COMPANIES: "companies",
} as const;

export const POLL_RESOURCE_CONFIG = {
  [PollResource.CONTACTS]: { label: "Contacts" },
  [PollResource.COMPANIES]: { label: "Companies" },
} as const;

export const pollResourceModel = Object.entries(POLL_RESOURCE_CONFIG).map(
  ([value, { label }]) => ({ label, value }),
);

export const SECONDS_PER_DAY = 86400;

export const LOOK_BACK_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export const API_VERSION_HEADER = "Intercom-Version";

export const MAX_PAGE_SIZE = 50;

export const DEFAULT_REGION = "us";

export const REGION_BASE_URLS: Record<string, string> = {
  us: "https://api.intercom.io/",
  eu: "https://api.eu.intercom.io/",
  au: "https://api.au.intercom.io/",
};

export const DEFAULT_BATCH_SIZE = 50;
