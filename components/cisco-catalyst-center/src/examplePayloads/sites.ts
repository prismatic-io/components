import type {
  ExecutionReference,
  Site,
  SiteHealth,
  SiteMembership,
  UpdateSiteResponse,
} from "../types";
import { getNetworkDeviceExamplePayload } from "./devices";

const exampleDeviceDetail = getNetworkDeviceExamplePayload.data.response;

const exampleSite: Site = {
  id: "a1b2c3d4-e5f6-4708-9a0b-1c2d3e4f5a6b",
  name: "Building 24",
  siteNameHierarchy: "Global/San Jose/Building 24",
  parentId: "b2c3d4e5-f6a7-4890-8b1c-2d3e4f5a6b7c",
  additionalInfo: [
    {
      nameSpace: "Location",
      attributes: {
        country: "United States",
        address: "275 E Tasman Dr, San Jose, CA 95134",
        latitude: "37.4180",
        longitude: "-121.9298",
        type: "building",
      },
    },
  ],
};

const exampleExecutionReference: ExecutionReference = {
  executionId: "c9d0e1f2-a3b4-4567-8c8d-9e0f1a2b3c4d",
  executionStatusUrl:
    "/dna/intent/api/v1/dnacaap/management/execution-status/c9d0e1f2-a3b4-4567-8c8d-9e0f1a2b3c4d",
  message: "The request has been accepted for execution",
};

const exampleSiteHealth: SiteHealth = {
  siteName: "Building 24",
  siteId: "a1b2c3d4-e5f6-4708-9a0b-1c2d3e4f5a6b",
  siteType: "building",
  healthyNetworkDevicePercentage: 96,
  healthyClientsPercentage: 91,
  clientHealthWired: 98,
  clientHealthWireless: 88,
  numberOfClients: 412,
  networkHealthAverage: 96,
};

export const listSitesExamplePayload = {
  data: { response: [exampleSite] },
};

export const createSiteExamplePayload = { data: exampleExecutionReference };

export const updateSiteExamplePayload: { data: UpdateSiteResponse } = {
  data: {
    result: "Success",
    response: { endTime: "1735689612000", startTime: "1735689600000" },
    status: "Success",
  },
};

export const deleteSiteExamplePayload = { data: exampleExecutionReference };

export const getSiteMembershipExamplePayload = {
  data: {
    site: { response: [exampleSite], version: "1.0" },
    device: [
      {
        response: [exampleDeviceDetail],
        version: "1.0",
        siteId: exampleSite.id,
      },
    ],
  } as SiteMembership,
};

export const assignDevicesToSiteExamplePayload = {
  data: exampleExecutionReference,
};

export const getSiteHealthExamplePayload = {
  data: { response: [exampleSiteHealth] },
};

export const selectSiteExamplePayload = {
  result: [
    { key: exampleSite.id, label: "Global/San Jose/Building 24" },
    {
      key: "b2c3d4e5-f6a7-4890-8b1c-2d3e4f5a6b7c",
      label: "Global/San Jose",
    },
  ],
};
