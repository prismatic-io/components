import { taskReferenceSchema } from "./common";

export const discoveryHttpCredentialSchema = {
  type: "object" as const,
  properties: {
    comments: {
      type: "string",
    },
    credentialType: {
      type: "string",
      enum: ["GLOBAL", "APP"],
    },
    description: {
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
    password: {
      type: "string",
    },
    port: {
      type: "integer",
    },
    secure: {
      type: "boolean",
    },
    username: {
      type: "string",
    },
  },
  required: ["password", "port", "username"],
};

export const discoverySchema = {
  type: "object" as const,
  properties: {
    attributeInfo: {
      type: "object",
    },
    cdpLevel: {
      type: "integer",
    },
    deviceIds: {
      type: "string",
    },
    discoveryCondition: {
      type: "string",
    },
    discoveryStatus: {
      type: "string",
    },
    discoveryType: {
      type: "string",
    },
    enablePasswordList: {
      type: "string",
    },
    globalCredentialIdList: {
      type: "array",
      items: {
        type: "string",
      },
    },
    httpReadCredential: discoveryHttpCredentialSchema,
    httpWriteCredential: discoveryHttpCredentialSchema,
    id: {
      type: "string",
    },
    ipAddressList: {
      type: "string",
    },
    ipFilterList: {
      type: "string",
    },
    isAutoCdp: {
      type: "boolean",
    },
    lldpLevel: {
      type: "integer",
    },
    name: {
      type: "string",
    },
    netconfPort: {
      type: "string",
    },
    numDevices: {
      type: "integer",
    },
    parentDiscoveryId: {
      type: "string",
    },
    passwordList: {
      type: "string",
    },
    preferredMgmtIPMethod: {
      type: "string",
    },
    protocolOrder: {
      type: "string",
    },
    retryCount: {
      type: "integer",
    },
    snmpAuthPassphrase: {
      type: "string",
    },
    snmpAuthProtocol: {
      type: "string",
    },
    snmpMode: {
      type: "string",
    },
    snmpPrivPassphrase: {
      type: "string",
    },
    snmpPrivProtocol: {
      type: "string",
    },
    snmpRoCommunity: {
      type: "string",
    },
    snmpRoCommunityDesc: {
      type: "string",
    },
    snmpRwCommunity: {
      type: "string",
    },
    snmpRwCommunityDesc: {
      type: "string",
    },
    snmpUserName: {
      type: "string",
    },
    timeOut: {
      type: "integer",
    },
    updateMgmtIp: {
      type: "boolean",
    },
    userNameList: {
      type: "string",
    },
  },
  required: ["discoveryStatus", "id"],
};

export const getDiscoveryOutputSchema = {
  type: "object" as const,
  properties: {
    response: discoverySchema,
    version: {
      type: "string",
    },
  },
  required: [],
};

export const discoveredDeviceSchema = {
  type: "object" as const,
  properties: {
    anchorWlcForAp: {
      type: "string",
    },
    authModelId: {
      type: "string",
    },
    avgUpdateFrequency: {
      type: "integer",
    },
    bootDateTime: {
      type: "string",
    },
    cliStatus: {
      type: "string",
    },
    duplicateDeviceId: {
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
    httpStatus: {
      type: "string",
    },
    id: {
      type: "string",
    },
    imageName: {
      type: "string",
    },
    ingressQueueConfig: {
      type: "string",
    },
    interfaceCount: {
      type: "string",
    },
    inventoryCollectionStatus: {
      type: "string",
    },
    inventoryReachabilityStatus: {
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
    netconfStatus: {
      type: "string",
    },
    numUpdates: {
      type: "integer",
    },
    pingStatus: {
      type: "string",
    },
    platformId: {
      type: "string",
    },
    portRange: {
      type: "string",
    },
    qosStatus: {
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
    snmpContact: {
      type: "string",
    },
    snmpLocation: {
      type: "string",
    },
    snmpStatus: {
      type: "string",
    },
    softwareVersion: {
      type: "string",
    },
    tag: {
      type: "string",
    },
    tagCount: {
      type: "integer",
    },
    type: {
      type: "string",
    },
    upTime: {
      type: "string",
    },
    vendor: {
      type: "string",
    },
    wlcApDeviceStatus: {
      type: "string",
    },
  },
  required: [
    "cliStatus",
    "family",
    "hostname",
    "httpStatus",
    "id",
    "interfaceCount",
    "inventoryCollectionStatus",
    "inventoryReachabilityStatus",
    "lastUpdated",
    "lineCardCount",
    "lineCardId",
    "macAddress",
    "managementIpAddress",
    "memorySize",
    "netconfStatus",
    "platformId",
    "reachabilityStatus",
    "role",
    "serialNumber",
    "snmpStatus",
    "softwareVersion",
    "tagCount",
    "type",
    "upTime",
  ],
};

export const listDiscoveryDevicesOutputSchema = {
  type: "object" as const,
  properties: {
    response: {
      type: "array",
      items: discoveredDeviceSchema,
    },
    version: {
      type: "string",
    },
  },
  required: [],
};

export const startDiscoveryOutputSchema = {
  type: "object" as const,
  properties: {
    response: taskReferenceSchema,
    version: {
      type: "string",
    },
  },
  required: [],
};

export const deleteDiscoveryOutputSchema = {
  type: "object" as const,
  properties: {
    response: taskReferenceSchema,
    version: {
      type: "string",
    },
  },
  required: [],
};
