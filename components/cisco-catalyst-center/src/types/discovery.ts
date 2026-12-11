import type { IntentApiResponse } from "./common";

interface DiscoveryHttpCredential {
  username: string;
  password: string;
  port: number;
  comments?: string;
  credentialType?: string;
  description?: string;
  id?: string;
  instanceTenantId?: string;
  instanceUuid?: string;
  secure?: boolean;
}

interface DiscoveryRecord {
  id: string;
  discoveryStatus: string;
  attributeInfo?: Record<string, unknown>;
  cdpLevel?: number;
  deviceIds?: string;
  discoveryCondition?: string;
  discoveryType?: string;
  enablePasswordList?: string;
  globalCredentialIdList?: string[];
  httpReadCredential?: DiscoveryHttpCredential;
  httpWriteCredential?: DiscoveryHttpCredential;
  ipAddressList?: string;
  ipFilterList?: string;
  isAutoCdp?: boolean;
  lldpLevel?: number;
  name?: string;
  netconfPort?: string;
  numDevices?: number;
  parentDiscoveryId?: string;
  passwordList?: string;
  preferredMgmtIPMethod?: string;
  protocolOrder?: string;
  retryCount?: number;
  snmpAuthPassphrase?: string;
  snmpAuthProtocol?: string;
  snmpMode?: string;
  snmpPrivPassphrase?: string;
  snmpPrivProtocol?: string;
  snmpRoCommunity?: string;
  snmpRoCommunityDesc?: string;
  snmpRwCommunity?: string;
  snmpRwCommunityDesc?: string;
  snmpUserName?: string;
  timeOut?: number;
  updateMgmtIp?: boolean;
  userNameList?: string;
}

export type DiscoveryResponse = IntentApiResponse<DiscoveryRecord>;
