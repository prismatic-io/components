export const INTENT_API_BASE = "/dna/intent/api/v1";

export const SYSTEM_API_BASE = "/dna/system/api/v1";

export const DATA_API_BASE = "/dna/data/api/v1";

export const AUTH_TOKEN_PATH = `${SYSTEM_API_BASE}/auth/token`;

export const AUTH_TOKEN_HEADER = "X-Auth-Token";

export const TOKEN_TTL_MS = 50 * 60 * 1000;

export const DEFAULT_PAGE_SIZE = 500;

export const SITE_HEALTH_PAGE_SIZE = 50;

export const SITE_HEALTH_DEFAULT_LIMIT = 25;

export const FIRST_OFFSET = 1;

export const MAX_PAGES = 1000;

export const WEBHOOK_SECRET_HEADER = "X-Webhook-Token";

export const ASSURANCE_ISSUES_PATH = `${DATA_API_BASE}/assuranceIssues`;

export const ISSUE_POLL_PAGE_SIZE = 25;

export const ISSUE_BATCH_SIZE = 50;

export const ISSUE_INDEXING_LAG_MS = 15 * 60 * 1000;

export const MAX_BATCHED_ISSUES = 1000;

export const HTTP_TOO_MANY_REQUESTS = 429;

export const ISSUE_RATE_LIMIT_RETRY_DELAY_MS = 60 * 1000;

export const ISSUE_RATE_LIMIT_RETRIES = 3;

export const LOOK_BACK_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export enum SiteType {
  Area = "area",
  Building = "building",
  Floor = "floor",
}

export enum DeviceFamily {
  Routers = "Routers",
  Switches = "Switches and Hubs",
  WirelessController = "Wireless Controller",
  UnifiedAP = "Unified AP",
  SecurityAndVPN = "Security and VPN",
}

export enum ReachabilityStatus {
  Reachable = "Reachable",
  Unreachable = "Unreachable",
  Ping = "Ping Reachable",
}

export enum IssuePriority {
  P1 = "P1",
  P2 = "P2",
  P3 = "P3",
  P4 = "P4",
}

export enum IssueStatus {
  Active = "ACTIVE",
  Ignored = "IGNORED",
  Resolved = "RESOLVED",
}

export enum AssuranceIssueStatus {
  Active = "active",
  Ignored = "ignored",
  Resolved = "resolved",
}

export enum TagMemberType {
  NetworkDevice = "networkdevice",
  Interface = "interface",
}

export enum DeviceType {
  NetworkDevice = "NETWORK_DEVICE",
  ComputeDevice = "COMPUTE_DEVICE",
  MerakiDashboard = "MERAKI_DASHBOARD",
  ThirdPartyDevice = "THIRD_PARTY_DEVICE",
}

export enum CliTransport {
  Ssh = "ssh",
  Telnet = "telnet",
}

export enum SnmpMode {
  NoAuthNoPriv = "noAuthnoPriv",
  AuthNoPriv = "authNoPriv",
  AuthPriv = "authPriv",
}

export enum DiscoveryType {
  Single = "Single",
  Range = "Range",
  MultiRange = "Multi Range",
  Cdp = "CDP",
  Lldp = "LLDP",
  Cidr = "CIDR",
}

export const SITE_TYPE_BODY_KEY: Record<string, string> = {
  [SiteType.Area]: "area",
  [SiteType.Building]: "building",
  [SiteType.Floor]: "floor",
};

export const FLOOR_RF_MODELS = [
  { label: "Cubes And Walled Offices", value: "Cubes And Walled Offices" },
  { label: "Drywall Office Only", value: "Drywall Office Only" },
  { label: "Indoor High Ceiling", value: "Indoor High Ceiling" },
  { label: "Outdoor Open Space", value: "Outdoor Open Space" },
];

export const TAG_MEMBER_TYPE_LABELS: Record<string, string> = {
  [TagMemberType.NetworkDevice]: "Network Device",
  [TagMemberType.Interface]: "Interface",
};
