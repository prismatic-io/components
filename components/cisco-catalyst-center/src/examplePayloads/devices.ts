import type { NetworkDevice, TaskReference } from "../types";

const exampleTaskReference: TaskReference = {
  taskId: "85c95140-50fc-4a57-994d-db58d3afe6b3",
  url: "dna/intent/api/v1/task/85c95140-50fc-4a57-994d-db58d3afe6b3",
};

const exampleDeviceBase: NetworkDevice = {
  id: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
  hostname: "border-router-01",
  managementIpAddress: "10.10.20.51",
  macAddress: "f8:7b:20:67:62:80",
  serialNumber: "FXS2231Q1ZY",
  platformId: "C9300-48UXM",
  family: "Switches and Hubs",
  series: "Cisco Catalyst 9300 Series Switches",
  type: "Cisco Catalyst 9300 Switch",
  role: "ACCESS",
  softwareType: "IOS-XE",
  softwareVersion: "17.9.4a",
  reachabilityStatus: "Reachable",
  collectionStatus: "Managed",
  upTime: "42 days, 6:13:55.42",
  uptimeSeconds: 3651235,
  locationName: "Global/San Jose/Building 24",
  lastUpdated: "2026-08-31 14:02:11",
  lastUpdateTime: 1788184931000,
  instanceTenantId: "5f9e3a2b1c4d5e6f7a8b9c0d",
  instanceUuid: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
  interfaceCount: "42",
  inventoryStatusDetail: "NA",
  lineCardCount: "0",
  lineCardId: "NA",
  memorySize: "3887505408",
  tagCount: "0",
  waasDeviceMode: "NA",
  dnsResolvedManagementAddress: "10.10.20.51",
  apEthernetMacAddress: "NA",
  reasonsForDeviceResync: "",
  lastDeviceResyncStartTime: "2026-08-31 13:55:02",
  managementState: "Managed",
};

const exampleDeviceDetail: NetworkDevice = {
  ...exampleDeviceBase,
  vendor: "Cisco",
  pendingSyncRequestsCount: "0",
  reasonsForPendingSyncRequests: "",
};

const exampleDeviceListItem: NetworkDevice = {
  ...exampleDeviceBase,
  lastManagedResyncReasons: "",
};

export const listNetworkDevicesExamplePayload = {
  data: { response: [exampleDeviceListItem] },
};

export const getNetworkDeviceExamplePayload = {
  data: { response: exampleDeviceDetail, version: "1.0" },
};

export const getNetworkDeviceByIpExamplePayload = {
  data: { response: exampleDeviceDetail, version: "1.0" },
};

export const getNetworkDeviceBySerialNumberExamplePayload = {
  data: { response: exampleDeviceDetail, version: "1.0" },
};

export const countNetworkDevicesExamplePayload = {
  data: { response: 128, version: "1.0" },
};

export const getNetworkDeviceConfigExamplePayload = {
  data: {
    response:
      "Building configuration...\n\nversion 17.9\nhostname border-router-01\n!\ninterface GigabitEthernet1/0/1\n description Uplink to distribution\n!\nend",
    version: "1.0",
  },
};

export const addNetworkDeviceExamplePayload = {
  data: { response: exampleTaskReference, version: "1.0" },
};

export const deleteNetworkDeviceExamplePayload = {
  data: { response: exampleTaskReference, version: "1.0" },
};

export const resyncNetworkDevicesExamplePayload = {
  data: { response: exampleTaskReference, version: "1.0" },
};

export const selectNetworkDeviceExamplePayload = {
  result: [
    { key: exampleDeviceDetail.id, label: "border-router-01" },
    { key: "2a5c6d7e-8f90-4b1c-8d2e-3f4a5b6c7d8e", label: "access-switch-14" },
  ],
};
