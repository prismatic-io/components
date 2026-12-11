import type { DeviceFamily, ReachabilityStatus } from "../constants";

export interface NetworkDevice {
  id: string;
  hostname?: string;
  managementIpAddress?: string;
  macAddress?: string;
  serialNumber?: string;
  platformId?: string;
  family?: DeviceFamily | string;
  series?: string;
  type?: string;
  role?: string;
  softwareType?: string;
  softwareVersion?: string;
  reachabilityStatus?: ReachabilityStatus | string;
  collectionStatus?: string;
  upTime?: string;
  location?: string;
  locationName?: string;
  lastUpdated?: string;
  [key: string]: unknown;
}

export interface SnmpV2InputComments {
  readCommunityComments: string;
  writeCommunityComments: string;
}

export interface SnmpV3InputComments {
  authProtocolComments: string;
  authPassphraseComments: string;
  privProtocolComments: string;
  privPassphraseComments: string;
}
