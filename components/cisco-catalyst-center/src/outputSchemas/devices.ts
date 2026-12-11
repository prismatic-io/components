import { taskReferenceSchema } from "./common";

export const networkDeviceListItemSchema = {
  type: "object" as const,
  properties: {
    reachabilityFailureReason: {
      type: "string",
    },
    reachabilityStatus: {
      type: "string",
    },
    series: {
      type: "string",
    },
    snmpContact: {
      type: "string",
    },
    snmpLocation: {
      type: "string",
    },
    tagCount: {
      type: "string",
    },
    tunnelUdpPort: {
      type: "string",
    },
    uptimeSeconds: {
      type: "number",
    },
    waasDeviceMode: {
      type: "string",
    },
    serialNumber: {
      type: "string",
    },
    lastUpdateTime: {
      type: "number",
    },
    macAddress: {
      type: "string",
    },
    upTime: {
      type: "string",
    },
    deviceSupportLevel: {
      type: "string",
    },
    hostname: {
      type: "string",
    },
    type: {
      type: "string",
    },
    memorySize: {
      type: "string",
    },
    family: {
      type: "string",
    },
    errorCode: {
      type: "string",
    },
    softwareType: {
      type: "string",
    },
    softwareVersion: {
      type: "string",
    },
    description: {
      type: "string",
    },
    roleSource: {
      type: "string",
    },
    location: {
      type: "string",
    },
    role: {
      type: "string",
    },
    collectionInterval: {
      type: "string",
    },
    inventoryStatusDetail: {
      type: "string",
    },
    apEthernetMacAddress: {
      type: "string",
    },
    apManagerInterfaceIp: {
      type: "string",
    },
    associatedWlcIp: {
      type: "string",
    },
    bootDateTime: {
      type: "string",
    },
    collectionStatus: {
      type: "string",
    },
    errorDescription: {
      type: "string",
    },
    interfaceCount: {
      type: "string",
    },
    lastUpdated: {
      type: "string",
    },
    lineCardCount: {
      type: "string",
    },
    lineCardId: {
      type: "string",
    },
    locationName: {
      type: "string",
    },
    managedAtleastOnce: {
      type: "boolean",
    },
    managementIpAddress: {
      type: "string",
    },
    platformId: {
      type: "string",
    },
    managementState: {
      type: "string",
    },
    pendingSyncRequestsCount: {
      type: "string",
    },
    reasonsForDeviceResync: {
      type: "string",
    },
    reasonsForPendingSyncRequests: {
      type: "string",
    },
    syncRequestedByApp: {
      type: "string",
    },
    lastManagedResyncReasons: {
      type: "string",
    },
    dnsResolvedManagementAddress: {
      type: "string",
    },
    lastDeviceResyncStartTime: {
      type: "string",
    },
    instanceTenantId: {
      type: "string",
    },
    instanceUuid: {
      type: "string",
    },
    id: {
      type: "string",
    },
  },
  required: [
    "reachabilityStatus",
    "series",
    "tagCount",
    "uptimeSeconds",
    "waasDeviceMode",
    "serialNumber",
    "lastUpdateTime",
    "macAddress",
    "upTime",
    "hostname",
    "type",
    "memorySize",
    "family",
    "softwareType",
    "softwareVersion",
    "role",
    "inventoryStatusDetail",
    "apEthernetMacAddress",
    "collectionStatus",
    "interfaceCount",
    "lastUpdated",
    "lineCardCount",
    "lineCardId",
    "managementIpAddress",
    "platformId",
    "managementState",
    "reasonsForDeviceResync",
    "lastManagedResyncReasons",
    "dnsResolvedManagementAddress",
    "lastDeviceResyncStartTime",
    "instanceTenantId",
    "instanceUuid",
    "id",
  ],
};

export const networkDeviceDetailSchema = {
  type: "object" as const,
  properties: {
    apManagerInterfaceIp: {
      type: "string",
    },
    associatedWlcIp: {
      type: "string",
    },
    bootDateTime: {
      type: "string",
    },
    collectionInterval: {
      type: "string",
    },
    collectionStatus: {
      type: "string",
    },
    errorCode: {
      type: "string",
    },
    errorDescription: {
      type: "string",
    },
    family: {
      type: "string",
    },
    hostname: {
      type: "string",
    },
    id: {
      type: "string",
    },
    instanceTenantId: {
      type: "string",
    },
    instanceUuid: {
      type: "string",
    },
    interfaceCount: {
      type: "string",
    },
    inventoryStatusDetail: {
      type: "string",
    },
    lastUpdateTime: {
      type: "number",
    },
    lastUpdated: {
      type: "string",
    },
    lineCardCount: {
      type: "string",
    },
    lineCardId: {
      type: "string",
    },
    location: {
      type: "string",
    },
    locationName: {
      type: "string",
    },
    macAddress: {
      type: "string",
    },
    managementIpAddress: {
      type: "string",
    },
    memorySize: {
      type: "string",
    },
    platformId: {
      type: "string",
    },
    reachabilityFailureReason: {
      type: "string",
    },
    reachabilityStatus: {
      type: "string",
    },
    role: {
      type: "string",
    },
    roleSource: {
      type: "string",
    },
    serialNumber: {
      type: "string",
    },
    series: {
      type: "string",
    },
    snmpContact: {
      type: "string",
    },
    snmpLocation: {
      type: "string",
    },
    softwareType: {
      type: "string",
    },
    softwareVersion: {
      type: "string",
    },
    tagCount: {
      type: "string",
    },
    tunnelUdpPort: {
      type: "string",
    },
    type: {
      type: "string",
    },
    upTime: {
      type: "string",
    },
    waasDeviceMode: {
      type: "string",
    },
    dnsResolvedManagementAddress: {
      type: "string",
    },
    apEthernetMacAddress: {
      type: "string",
    },
    vendor: {
      type: "string",
    },
    reasonsForPendingSyncRequests: {
      type: "string",
    },
    pendingSyncRequestsCount: {
      type: "string",
    },
    reasonsForDeviceResync: {
      type: "string",
    },
    lastDeviceResyncStartTime: {
      type: "string",
    },
    uptimeSeconds: {
      type: "number",
    },
    managedAtleastOnce: {
      type: "boolean",
    },
    deviceSupportLevel: {
      type: "string",
    },
    managementState: {
      type: "string",
    },
    description: {
      type: "string",
    },
  },
  required: [
    "collectionStatus",
    "family",
    "hostname",
    "id",
    "instanceTenantId",
    "instanceUuid",
    "interfaceCount",
    "inventoryStatusDetail",
    "lastUpdateTime",
    "lastUpdated",
    "lineCardCount",
    "lineCardId",
    "macAddress",
    "managementIpAddress",
    "memorySize",
    "platformId",
    "reachabilityStatus",
    "role",
    "serialNumber",
    "series",
    "softwareType",
    "softwareVersion",
    "tagCount",
    "type",
    "upTime",
    "waasDeviceMode",
    "dnsResolvedManagementAddress",
    "apEthernetMacAddress",
    "vendor",
    "reasonsForPendingSyncRequests",
    "pendingSyncRequestsCount",
    "reasonsForDeviceResync",
    "lastDeviceResyncStartTime",
    "uptimeSeconds",
    "managementState",
  ],
};

export const listNetworkDevicesOutputSchema = {
  type: "object" as const,
  properties: {
    response: {
      type: "array",
      items: networkDeviceListItemSchema,
    },
  },
  required: ["response"],
};

export const getNetworkDeviceOutputSchema = {
  type: "object" as const,
  properties: {
    response: networkDeviceDetailSchema,
    version: {
      type: "string",
    },
  },
  required: [],
};

export const getNetworkDeviceByIpOutputSchema = {
  type: "object" as const,
  properties: {
    response: networkDeviceDetailSchema,
    version: {
      type: "string",
    },
  },
  required: [],
};

export const getNetworkDeviceBySerialNumberOutputSchema = {
  type: "object" as const,
  properties: {
    response: networkDeviceDetailSchema,
    version: {
      type: "string",
    },
  },
  required: [],
};

export const countNetworkDevicesOutputSchema = {
  type: "object" as const,
  properties: {
    response: {
      type: "integer",
    },
    version: {
      type: "string",
    },
  },
  required: [],
};

export const getNetworkDeviceConfigOutputSchema = {
  type: "object" as const,
  properties: {
    response: {
      type: "string",
    },
    version: {
      type: "string",
    },
  },
  required: [],
};

export const addNetworkDeviceOutputSchema = {
  type: "object" as const,
  properties: {
    response: taskReferenceSchema,
    version: {
      type: "string",
    },
  },
  required: [],
};

export const deleteNetworkDeviceOutputSchema = {
  type: "object" as const,
  properties: {
    response: taskReferenceSchema,
    version: {
      type: "string",
    },
  },
  required: [],
};

export const resyncNetworkDevicesOutputSchema = {
  type: "object" as const,
  properties: {
    response: taskReferenceSchema,
    version: {
      type: "string",
    },
  },
  required: [],
};
