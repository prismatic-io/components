import type {
  ClientDetailResponse,
  ClientEnrichmentDetail,
  ClientHealthResponse,
} from "../types";
import { listEnvelope } from "../utils";
import { getNetworkDeviceExamplePayload } from "./devices";

const exampleDeviceDetail = getNetworkDeviceExamplePayload.data.response;

export const getClientDetailExamplePayload: { data: ClientDetailResponse } = {
  data: {
    detail: {
      id: "F8:7B:20:67:62:80",
      connectionStatus: "CONNECTED",
      hostType: "WIRELESS",
      userId: "jdoe",
      hostName: "jdoe-laptop",
      hostOs: "macOS",
      hostMac: "f8:7b:20:67:62:80",
      hostIpV4: "10.10.30.72",
      clientConnection: "border-router-01",
      healthScore: [{ healthType: "OVERALL", score: 10, reason: "" }],
      ssid: "corp-wifi",
    },
    connectionInfo: {
      hostType: "WIRELESS",
      nwDeviceName: "border-router-01",
      nwDeviceMac: "f8:7b:20:67:62:80",
      protocol: "802.11ac",
      band: "5.0",
      channel: "36",
    },
    topology: { nodes: [], links: [] },
  },
};

export const getClientHealthExamplePayload: { data: ClientHealthResponse } = {
  data: listEnvelope([
    {
      siteId: "global",
      scoreDetail: [
        {
          scoreCategory: { scoreCategory: "CLIENT_TYPE", value: "ALL" },
          scoreValue: 91,
          clientCount: 412,
          clientUniqueCount: 412,
          starttime: 1735689300000,
          endtime: 1735689600000,
        },
      ],
    },
  ]),
};

export const getClientEnrichmentDetailsExamplePayload: {
  data: ClientEnrichmentDetail[];
} = {
  data: [
    {
      userDetails: {
        id: "F8:7B:20:67:62:80",
        connectionStatus: "CONNECTED",
        hostType: "WIRELESS",
        userId: "jdoe",
        hostName: "jdoe-laptop",
        hostMac: "f8:7b:20:67:62:80",
        hostIpV4: "10.10.30.72",
      },
      connectedDevice: [
        {
          deviceDetails: {
            id: exampleDeviceDetail.id,
            hostname: exampleDeviceDetail.hostname,
            managementIpAddress: exampleDeviceDetail.managementIpAddress,
            macAddress: exampleDeviceDetail.macAddress,
            serialNumber: exampleDeviceDetail.serialNumber,
            platformId: exampleDeviceDetail.platformId,
            family: exampleDeviceDetail.family,
            series: exampleDeviceDetail.series,
            type: exampleDeviceDetail.type,
            role: exampleDeviceDetail.role,
            softwareVersion: exampleDeviceDetail.softwareVersion,
            reachabilityStatus: exampleDeviceDetail.reachabilityStatus,
            collectionStatus: exampleDeviceDetail.collectionStatus,
            upTime: exampleDeviceDetail.upTime,
            locationName: exampleDeviceDetail.locationName,
            lastUpdated: exampleDeviceDetail.lastUpdated,
          },
        },
      ],
      issueDetails: { issue: [] },
    },
  ],
};
