import type { SiteType } from "../constants";

export interface Site {
  id: string;
  name?: string;
  siteNameHierarchy?: string;
  parentId?: string;
  additionalInfo?: unknown[];
  [key: string]: unknown;
}
export interface SiteHealth {
  siteName?: string;
  siteId?: string;
  siteType?: SiteType | string;
  healthyNetworkDevicePercentage?: number;
  healthyClientsPercentage?: number;
  clientHealthWired?: number;
  clientHealthWireless?: number;
  numberOfClients?: number;
  networkHealthAverage?: number;
  [key: string]: unknown;
}
export interface SiteMembership {
  site?: unknown;
  device?: unknown[];
  [key: string]: unknown;
}

interface UpdateSiteExecution {
  endTime?: string;
  version?: string;
  startTime?: string;
  progress?: string;
  data?: string;
  serviceType?: string;
  operationIdList?: string[];
  isError?: string;
  rootId?: string;
  instanceTenantId?: string;
  id?: string;
}

export interface UpdateSiteResponse {
  result?: string;
  response?: UpdateSiteExecution;
  status?: string;
}

export interface SiteDetailsComments {
  comments: string;
  areaNameComments: string;
  buildingNameComments: string;
  floorNameComments: string;
}
