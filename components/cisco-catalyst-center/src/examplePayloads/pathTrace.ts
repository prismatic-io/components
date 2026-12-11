import type { PathTraceResponse } from "../types";
export const initiatePathTraceExamplePayload = {
  data: {
    response: {
      flowAnalysisId: "b8c9d0e1-f2a3-4456-8b7c-8d9e0f1a2b3c",
      taskId: "85c95140-50fc-4a57-994d-db58d3afe6b3",
      url: "/dna/intent/api/v1/flow-analysis/b8c9d0e1-f2a3-4456-8b7c-8d9e0f1a2b3c",
    },
    version: "1.0",
  },
};

export const getPathTraceExamplePayload: { data: PathTraceResponse } = {
  data: {
    response: {
      request: {
        id: "b8c9d0e1-f2a3-4456-8b7c-8d9e0f1a2b3c",
        sourceIP: "10.10.20.51",
        destIP: "10.10.30.72",
        protocol: "TCP",
        status: "COMPLETED",
        createTime: 1735689600000,
        lastUpdateTime: 1735689612000,
      },
      detailedStatus: {
        aclTraceCalculation: "SUCCESS",
        aclTraceCalculationFailureReason: "",
      },
      properties: ["DEVICE-STATS", "INTERFACE-STATS"],
      networkElementsInfo: [
        {
          id: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
          name: "border-router-01",
          ip: "10.10.20.51",
          role: "ACCESS",
          type: "Switches and Hubs",
          deviceStatistics: {
            cpuStatistics: {
              fiveSecsUsageInPercentage: 14,
              oneMinUsageInPercentage: 13,
              fiveMinUsageInPercentage: 12,
              refreshedAt: 1735689610000,
            },
            memoryStatistics: {
              memoryUsage: 1830912,
              totalMemory: 3887505,
              refreshedAt: 1735689610000,
            },
          },
          deviceStatsCollection: "SUCCESS",
          linkInformationSource: "Switched",
          perfMonCollection: "INACTIVE",
          perfMonitorStatistics: [],
          tunnels: [],
        },
      ],
    },
    version: "1.0",
  },
};
