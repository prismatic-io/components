import type { IntentApiResponse } from "./common";

interface ClientHealthScore {
  healthType?: string;
  reason?: string;
  score?: number;
}

interface ClientDetailRecord {
  id?: string;
  connectionStatus?: string;
  hostType?: string;
  userId?: string;
  hostName?: string;
  hostOs?: string;
  hostVersion?: string;
  hostMac?: string;
  hostIpV4?: string;
  hostIpV6?: string[];
  authType?: string;
  vlanId?: number;
  ssid?: string;
  location?: string;
  clientConnection?: string;
  connectedDevice?: unknown[];
  healthScore?: ClientHealthScore[];
  issueCount?: number;
  lastUpdated?: number;
  [key: string]: unknown;
}

interface ClientConnectionInfo {
  hostType?: string;
  nwDeviceName?: string;
  nwDeviceMac?: string;
  protocol?: string;
  band?: string;
  spatialStream?: string;
  channel?: string;
  channelWidth?: string;
  wmm?: string;
  uapsd?: string;
  timestamp?: number;
}

export interface ClientDetailResponse {
  detail?: ClientDetailRecord;
  connectionInfo?: ClientConnectionInfo;
  topology?: {
    nodes?: unknown[];
    links?: unknown[];
  };
}

export interface ClientEnrichmentDetail {
  userDetails?: ClientDetailRecord;
  connectedDevice?: { deviceDetails?: Record<string, unknown> }[];
  issueDetails?: { issue?: unknown[] };
}

interface ClientHealthScoreDetail {
  scoreCategory?: { scoreCategory?: string; value?: string };
  scoreValue?: number;
  clientCount?: number;
  clientUniqueCount?: number;
  maintenanceAffectedClientCount?: number;
  randomMacCount?: number;
  duidCount?: number;
  starttime?: number;
  endtime?: number;
  connectedToUdnCount?: number;
  unconnectedToUdnCount?: number;
  scoreList?: Record<string, unknown>[];
}

interface ClientHealthSite {
  siteId?: string;
  scoreDetail?: ClientHealthScoreDetail[];
}

export type ClientHealthResponse = IntentApiResponse<ClientHealthSite[]>;
