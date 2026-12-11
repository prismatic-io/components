import type { IntentApiResponse } from "./common";

interface PathTraceRequest {
  id: string;
  sourceIP: string;
  destIP: string;
  status: string;
  createTime: number;
  lastUpdateTime: number;
  controlPath?: boolean;
  destPort?: string;
  failureReason?: string;
  inclusions?: string[];
  periodicRefresh?: boolean;
  protocol?: string;
  sourcePort?: string;
  previousFlowAnalysisId?: string;
}

interface PathTraceNetworkElementInfo {
  id: string;
  name: string;
  ip: string;
  role: string;
  type: string;
  tunnels: string[];
  linkInformationSource: string;
  deviceStatsCollection: string;
  perfMonCollection: string;
  deviceStatistics: Record<string, unknown>;
  perfMonitorStatistics: unknown[];
  accuracyList?: unknown[];
  detailedStatus?: Record<string, unknown>;
  deviceStatsCollectionFailureReason?: string;
  egressInterface?: Record<string, unknown>;
  flexConnect?: Record<string, unknown>;
  ingressInterface?: Record<string, unknown>;
  perfMonCollectionFailureReason?: string;
  ssid?: string;
  wlanId?: string;
}

interface PathTraceNetworkElement {
  id: string;
  name: string;
  ip: string;
  role: string;
  type: string;
  tunnels: string[];
  linkInformationSource: string;
  deviceStatsCollection: string;
  perfMonCollection: string;
  accuracyList?: unknown[];
  detailedStatus?: Record<string, unknown>;
  deviceStatistics?: Record<string, unknown>;
  deviceStatsCollectionFailureReason?: string;
  egressPhysicalInterface?: Record<string, unknown>;
  egressVirtualInterface?: Record<string, unknown>;
  flexConnect?: Record<string, unknown>;
  ingressPhysicalInterface?: Record<string, unknown>;
  ingressVirtualInterface?: Record<string, unknown>;
  perfMonCollectionFailureReason?: string;
  perfMonStatistics?: unknown[];
  ssid?: string;
  wlanId?: string;
}

interface PathTraceRecord {
  request: PathTraceRequest;
  detailedStatus: {
    aclTraceCalculation?: string;
    aclTraceCalculationFailureReason?: string;
  };
  properties: string[];
  networkElementsInfo: PathTraceNetworkElementInfo[];
  lastUpdate?: string;
  networkElements?: PathTraceNetworkElement[];
}

export type PathTraceResponse = IntentApiResponse<PathTraceRecord>;
