export const pathTraceAclPortSchema = {
  type: "object" as const,
  properties: {
    destPorts: {
      type: "array",
      items: {
        type: "string",
      },
    },
    sourcePorts: {
      type: "array",
      items: {
        type: "string",
      },
    },
  },
};

export const pathTraceMatchingPortSchema = {
  type: "object" as const,
  properties: {
    ports: {
      type: "array",
      items: pathTraceAclPortSchema,
    },
    protocol: {
      type: "string",
    },
  },
};

export const pathTraceMatchingAceSchema = {
  type: "object" as const,
  properties: {
    ace: {
      type: "string",
    },
    matchingPorts: {
      type: "array",
      items: pathTraceMatchingPortSchema,
    },
    result: {
      type: "string",
    },
  },
};

export const pathTraceAclAnalysisSchema = {
  type: "object" as const,
  properties: {
    aclName: {
      type: "string",
    },
    matchingAces: {
      type: "array",
      items: pathTraceMatchingAceSchema,
    },
    result: {
      type: "string",
    },
  },
};

export const pathTraceInterfaceStatisticsSchema = {
  type: "object" as const,
  properties: {
    adminStatus: {
      type: "string",
    },
    inputPackets: {
      type: "integer",
    },
    inputQueueCount: {
      type: "integer",
    },
    inputQueueDrops: {
      type: "integer",
    },
    inputQueueFlushes: {
      type: "integer",
    },
    inputQueueMaxDepth: {
      type: "integer",
    },
    inputRatebps: {
      type: "integer",
    },
    operationalStatus: {
      type: "string",
    },
    outputDrop: {
      type: "integer",
    },
    outputPackets: {
      type: "integer",
    },
    outputQueueCount: {
      type: "integer",
    },
    outputQueueDepth: {
      type: "integer",
    },
    outputRatebps: {
      type: "integer",
    },
    refreshedAt: {
      type: "integer",
    },
  },
};

export const pathTraceVxlanInfoSchema = {
  type: "object" as const,
  properties: {
    dscp: {
      type: "string",
    },
    vnid: {
      type: "string",
    },
  },
};

export const pathTracePathOverlayInfoSchema = {
  type: "object" as const,
  properties: {
    controlPlane: {
      type: "string",
    },
    dataPacketEncapsulation: {
      type: "string",
    },
    destIp: {
      type: "string",
    },
    destPort: {
      type: "string",
    },
    protocol: {
      type: "string",
    },
    sourceIp: {
      type: "string",
    },
    sourcePort: {
      type: "string",
    },
    vxlanInfo: pathTraceVxlanInfoSchema,
  },
};

export const pathTraceQosStatisticsSchema = {
  type: "object" as const,
  properties: {
    classMapName: {
      type: "string",
    },
    dropRate: {
      type: "integer",
    },
    numBytes: {
      type: "integer",
    },
    numPackets: {
      type: "integer",
    },
    offeredRate: {
      type: "integer",
    },
    queueBandwidthbps: {
      type: "string",
    },
    queueDepth: {
      type: "integer",
    },
    queueNoBufferDrops: {
      type: "integer",
    },
    queueTotalDrops: {
      type: "integer",
    },
    refreshedAt: {
      type: "integer",
    },
  },
};

export const pathTraceInterfaceSchema = {
  type: "object" as const,
  properties: {
    aclAnalysis: pathTraceAclAnalysisSchema,
    id: {
      type: "string",
    },
    interfaceStatistics: pathTraceInterfaceStatisticsSchema,
    interfaceStatsCollection: {
      type: "string",
    },
    interfaceStatsCollectionFailureReason: {
      type: "string",
    },
    name: {
      type: "string",
    },
    pathOverlayInfo: {
      type: "array",
      items: pathTracePathOverlayInfoSchema,
    },
    qosStatistics: {
      type: "array",
      items: pathTraceQosStatisticsSchema,
    },
    qosStatsCollection: {
      type: "string",
    },
    qosStatsCollectionFailureReason: {
      type: "string",
    },
    usedVlan: {
      type: "string",
    },
    vrfName: {
      type: "string",
    },
  },
  required: ["aclAnalysis", "interfaceStatsCollection", "qosStatsCollection"],
};

export const pathTraceInterfaceGroupSchema = {
  type: "object" as const,
  properties: {
    physicalInterface: pathTraceInterfaceSchema,
    virtualInterface: {
      type: "array",
      items: pathTraceInterfaceSchema,
    },
  },
};

export const pathTraceDetailedStatusSchema = {
  type: "object" as const,
  properties: {
    aclTraceCalculation: {
      type: "string",
    },
    aclTraceCalculationFailureReason: {
      type: "string",
    },
  },
};

export const pathTraceAccuracySchema = {
  type: "object" as const,
  properties: {
    percent: {
      type: "integer",
    },
    reason: {
      type: "string",
    },
  },
};

export const pathTraceCpuStatisticsSchema = {
  type: "object" as const,
  properties: {
    fiveMinUsageInPercentage: {
      type: "number",
    },
    fiveSecsUsageInPercentage: {
      type: "number",
    },
    oneMinUsageInPercentage: {
      type: "number",
    },
    refreshedAt: {
      type: "integer",
    },
  },
};

export const pathTraceMemoryStatisticsSchema = {
  type: "object" as const,
  properties: {
    memoryUsage: {
      type: "integer",
    },
    refreshedAt: {
      type: "integer",
    },
    totalMemory: {
      type: "integer",
    },
  },
};

export const pathTraceDeviceStatisticsSchema = {
  type: "object" as const,
  properties: {
    cpuStatistics: pathTraceCpuStatisticsSchema,
    memoryStatistics: pathTraceMemoryStatisticsSchema,
  },
  required: ["cpuStatistics", "memoryStatistics"],
};

export const pathTraceFlexConnectSchema = {
  type: "object" as const,
  properties: {
    authentication: {
      type: "string",
      enum: ["LOCAL", "CENTRAL"],
    },
    dataSwitching: {
      type: "string",
      enum: ["LOCAL", "CENTRAL"],
    },
    egressAclAnalysis: pathTraceAclAnalysisSchema,
    ingressAclAnalysis: pathTraceAclAnalysisSchema,
    wirelessLanControllerId: {
      type: "string",
    },
    wirelessLanControllerName: {
      type: "string",
    },
  },
};

export const pathTracePerfMonStatisticsSchema = {
  type: "object" as const,
  properties: {
    byteRate: {
      type: "integer",
    },
    destIpAddress: {
      type: "string",
    },
    destPort: {
      type: "string",
    },
    inputInterface: {
      type: "string",
    },
    ipv4DSCP: {
      type: "string",
    },
    ipv4TTL: {
      type: "integer",
    },
    outputInterface: {
      type: "string",
    },
    packetBytes: {
      type: "integer",
    },
    packetCount: {
      type: "integer",
    },
    packetLoss: {
      type: "integer",
    },
    packetLossPercentage: {
      type: "number",
    },
    protocol: {
      type: "string",
    },
    refreshedAt: {
      type: "integer",
    },
    rtpJitterMax: {
      type: "integer",
    },
    rtpJitterMean: {
      type: "integer",
    },
    rtpJitterMin: {
      type: "integer",
    },
    sourceIpAddress: {
      type: "string",
    },
    sourcePort: {
      type: "string",
    },
  },
};

export const pathTraceNetworkElementSchema = {
  type: "object" as const,
  properties: {
    accuracyList: {
      type: "array",
      items: pathTraceAccuracySchema,
    },
    detailedStatus: pathTraceDetailedStatusSchema,
    deviceStatistics: pathTraceDeviceStatisticsSchema,
    deviceStatsCollection: {
      type: "string",
    },
    deviceStatsCollectionFailureReason: {
      type: "string",
    },
    egressPhysicalInterface: pathTraceInterfaceSchema,
    egressVirtualInterface: pathTraceInterfaceSchema,
    flexConnect: pathTraceFlexConnectSchema,
    id: {
      type: "string",
    },
    ingressPhysicalInterface: pathTraceInterfaceSchema,
    ingressVirtualInterface: pathTraceInterfaceSchema,
    ip: {
      type: "string",
    },
    linkInformationSource: {
      type: "string",
    },
    name: {
      type: "string",
    },
    perfMonCollection: {
      type: "string",
    },
    perfMonCollectionFailureReason: {
      type: "string",
    },
    perfMonStatistics: {
      type: "array",
      items: pathTracePerfMonStatisticsSchema,
    },
    role: {
      type: "string",
    },
    ssid: {
      type: "string",
    },
    tunnels: {
      type: "array",
      items: {
        type: "string",
      },
    },
    type: {
      type: "string",
    },
    wlanId: {
      type: "string",
    },
  },
  required: [
    "deviceStatsCollection",
    "id",
    "ip",
    "linkInformationSource",
    "name",
    "perfMonCollection",
    "role",
    "tunnels",
    "type",
  ],
};

export const pathTraceNetworkElementInfoSchema = {
  type: "object" as const,
  properties: {
    accuracyList: {
      type: "array",
      items: pathTraceAccuracySchema,
    },
    detailedStatus: pathTraceDetailedStatusSchema,
    deviceStatistics: pathTraceDeviceStatisticsSchema,
    deviceStatsCollection: {
      type: "string",
    },
    deviceStatsCollectionFailureReason: {
      type: "string",
    },
    egressInterface: pathTraceInterfaceGroupSchema,
    flexConnect: pathTraceFlexConnectSchema,
    id: {
      type: "string",
    },
    ingressInterface: pathTraceInterfaceGroupSchema,
    ip: {
      type: "string",
    },
    linkInformationSource: {
      type: "string",
    },
    name: {
      type: "string",
    },
    perfMonCollection: {
      type: "string",
    },
    perfMonCollectionFailureReason: {
      type: "string",
    },
    perfMonitorStatistics: {
      type: "array",
      items: pathTracePerfMonStatisticsSchema,
    },
    role: {
      type: "string",
    },
    ssid: {
      type: "string",
    },
    tunnels: {
      type: "array",
      items: {
        type: "string",
      },
    },
    type: {
      type: "string",
    },
    wlanId: {
      type: "string",
    },
  },
  required: [
    "deviceStatistics",
    "deviceStatsCollection",
    "id",
    "ip",
    "linkInformationSource",
    "name",
    "perfMonCollection",
    "perfMonitorStatistics",
    "role",
    "tunnels",
    "type",
  ],
};

export const pathTraceRequestSchema = {
  type: "object" as const,
  properties: {
    controlPath: {
      type: "boolean",
    },
    createTime: {
      type: "integer",
    },
    destIP: {
      type: "string",
    },
    destPort: {
      type: "string",
    },
    failureReason: {
      type: "string",
    },
    id: {
      type: "string",
    },
    inclusions: {
      type: "array",
      items: {
        type: "string",
      },
    },
    lastUpdateTime: {
      type: "integer",
    },
    periodicRefresh: {
      type: "boolean",
    },
    protocol: {
      type: "string",
    },
    sourceIP: {
      type: "string",
    },
    sourcePort: {
      type: "string",
    },
    status: {
      type: "string",
    },
    previousFlowAnalysisId: {
      type: "string",
    },
  },
  required: [
    "createTime",
    "destIP",
    "id",
    "lastUpdateTime",
    "sourceIP",
    "status",
  ],
};

export const getPathTraceOutputSchema = {
  type: "object" as const,
  properties: {
    response: {
      type: "object",
      properties: {
        detailedStatus: pathTraceDetailedStatusSchema,
        lastUpdate: {
          type: "string",
        },
        networkElements: {
          type: "array",
          items: pathTraceNetworkElementSchema,
        },
        networkElementsInfo: {
          type: "array",
          items: pathTraceNetworkElementInfoSchema,
        },
        properties: {
          type: "array",
          items: {
            type: "string",
          },
        },
        request: pathTraceRequestSchema,
      },
      required: [
        "detailedStatus",
        "networkElementsInfo",
        "properties",
        "request",
      ],
    },
    version: {
      type: "string",
    },
  },
  required: [],
};

export const initiatePathTraceOutputSchema = {
  type: "object" as const,
  properties: {
    response: {
      type: "object",
      properties: {
        flowAnalysisId: {
          type: "string",
        },
        taskId: {
          type: "string",
        },
        url: {
          type: "string",
        },
      },
    },
    version: {
      type: "string",
    },
  },
  required: [],
};
