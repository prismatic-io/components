import type { DiscoveryResponse, NetworkDevice } from "../types";
import { listEnvelope } from "../utils";
import { addNetworkDeviceExamplePayload } from "./devices";

const exampleTaskReference = addNetworkDeviceExamplePayload.data.response;

const exampleDiscoveryDevice: NetworkDevice = {
  id: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
  hostname: "border-router-01",
  managementIpAddress: "10.10.20.51",
  macAddress: "f8:7b:20:67:62:80",
  serialNumber: "FXS2231Q1ZY",
  platformId: "C9300-48UXM",
  family: "Switches and Hubs",
  type: "Cisco Catalyst 9300 Switch",
  role: "ACCESS",
  softwareVersion: "17.9.4a",
  reachabilityStatus: "Reachable",
  upTime: "42 days, 6:13:55.42",
  locationName: "Global/San Jose/Building 24",
  lastUpdated: "2026-08-31 14:02:11",
  cliStatus: "Success",
  httpStatus: "Success",
  interfaceCount: "42",
  inventoryCollectionStatus: "Managed",
  inventoryReachabilityStatus: "Reachable",
  lineCardCount: "0",
  lineCardId: "NA",
  memorySize: "3887505408",
  netconfStatus: "Success",
  snmpStatus: "Success",
  tagCount: 0,
};

export const startDiscoveryExamplePayload = {
  data: { response: exampleTaskReference, version: "1.0" },
};

export const getDiscoveryExamplePayload: { data: DiscoveryResponse } = {
  data: {
    response: {
      id: "42",
      name: "Campus core discovery",
      discoveryType: "Range",
      ipAddressList: "10.10.20.1-10.10.20.50",
      discoveryCondition: "Complete",
      discoveryStatus: "Inactive",
      numDevices: 12,
      protocolOrder: "ssh",
      retryCount: 3,
      timeOut: 5,
    },
    version: "1.0",
  },
};

export const listDiscoveryDevicesExamplePayload = {
  data: listEnvelope([exampleDiscoveryDevice]),
};

export const deleteDiscoveryExamplePayload = {
  data: { response: exampleTaskReference, version: "1.0" },
};
