import type { TriggerPayload } from "@prismatic-io/spectral";
import type {
  AssuranceIssue,
  AssuranceIssueDetail,
  IssueEnrichmentResponse,
  NetworkHealthResponse,
} from "../types";
import { listEnvelope } from "../utils";

const exampleIssue: AssuranceIssue = {
  issueId: "d0e1f2a3-b4c5-4678-9d0e-1f2a3b4c5d6e",
  name: "Interface GigabitEthernet1/0/1 is Down on Network Device 10.10.20.51",
  siteId: "a1b2c3d4-e5f6-4708-9a0b-1c2d3e4f5a6b",
  deviceId: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
  deviceRole: "ACCESS",
  aiDriven: "No",
  clientMac: "",
  issue_occurence_count: 1,
  status: "active",
  priority: "P2",
  category: "Connectivity",
  last_occurence_time: 1735689600000,
};

const exampleAssuranceIssueDetail: AssuranceIssueDetail = {
  issueId: "d0e1f2a3-b4c5-4678-9d0e-1f2a3b4c5d6e",
  name: "Interface GigabitEthernet1/0/1 is Down on Network Device 10.10.20.51",
  description:
    "Interface GigabitEthernet1/0/1 on border-router-01 went down and has not recovered.",
  summary: "Interface GigabitEthernet1/0/1 is Down",
  priority: "P2",
  severity: "HIGH",
  status: "active",
  category: "Connectivity",
  deviceType: "Cisco Catalyst 9300 Switch",
  entityType: "network_device",
  entityId: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
  siteId: "a1b2c3d4-e5f6-4708-9a0b-1c2d3e4f5a6b",
  siteName: "Building 24",
  siteHierarchy: "Global/San Jose/Building 24",
  isGlobal: false,
  firstOccurredTime: 1735689600000,
  mostRecentOccurredTime: 1735689600000,
};

const exampleTriggerEnvelope = {
  pathFragment: "",
  webhookUrls: {},
  webhookApiKeys: {},
  invokeUrl: "",
  executionId: "RXhhbXBsZUV4ZWN1dGlvblJlc3VsdElk",
  customer: {
    id: "testCustomerId",
    name: "Test Customer",
    externalId: "testExternalId",
  },
  instance: { id: "testInstanceId", name: "Test Instance" },
  user: {
    id: "testUserId",
    email: "user@example.com",
    name: "Test User",
    externalId: "testUserExternalId",
  },
  integration: {
    id: "testIntegrationId",
    name: "Test Integration",
    versionSequenceId: "1",
    externalVersion: "",
  },
  flow: { id: "testFlowId", name: "Test Flow", stableId: "" },
  startedAt: "2026-09-01T14:00:00.000Z",
  globalDebug: false,
};

export const getNetworkHealthExamplePayload: { data: NetworkHealthResponse } = {
  data: {
    version: "1.0",
    response: [
      {
        time: "2026-09-01T14:00:00.000+0000",
        healthScore: 96,
        totalCount: 128,
        goodCount: 123,
        badCount: 5,
        entity: "global",
        timeinMillis: 1735689600000,
      },
    ],
    measuredBy: "global",
    latestMeasuredByEntity: "global",
    latestHealthScore: 96,
  },
};

export const listIssuesExamplePayload = {
  data: listEnvelope([exampleIssue]),
};

export const getIssueEnrichmentDetailsExamplePayload: {
  data: IssueEnrichmentResponse;
} = {
  data: {
    issueDetails: {
      issue: [
        {
          issueId: exampleIssue.issueId,
          issueSource: "Cisco DNA",
          issueCategory: "Connectivity",
          issueName: exampleIssue.name,
          issueDescription:
            "This interface has been administratively or operationally down.",
          issuePriority: "P2",
          issueSummary: "Interface down on border-router-01",
          issueTimestamp: 1735689600000,
          suggestedActions: [
            {
              message:
                "Verify the interface is enabled and the cable is seated.",
              steps: [],
            },
          ],
          impactedHosts: [],
        },
      ],
    },
  },
};

export const catalystCenterWebhookExamplePayload: { payload: TriggerPayload } =
  {
    payload: {
      headers: {
        "content-type": "application/json",
        "x-webhook-token": "s3cur3-w3bh00k-t0k3n",
      },
      queryParameters: {},
      rawBody: { data: "" },
      body: {
        data: {
          version: "1.0.0",
          instanceId: "e1f2a3b4-c5d6-4789-8e0f-1a2b3c4d5e6f",
          eventId: "NETWORK-NON-FABRIC_WIRED-1-251",
          name: "Interface Down",
          namespace: "ASSURANCE",
          type: "NETWORK",
          category: "ALERT",
          severity: 2,
          timestamp: 1735689600000,
          source: "EXTERNAL",
          network: { siteHierarchy: "Global/San Jose/Building 24" },
          details: {
            Device: "10.10.20.51",
            Type: "Network Device",
            Assurance_Issue_Details: exampleIssue.name,
            Assurance_Issue_Priority: "P2",
            Assurance_Issue_Status: "active",
          },
        },
      },
      ...exampleTriggerEnvelope,
    },
  };

export const pollIssuesExamplePayload: {
  payload: TriggerPayload;
  polledNoChanges: boolean;
} = {
  payload: {
    headers: {},
    queryParameters: {},
    rawBody: { data: "" },
    body: { data: [exampleAssuranceIssueDetail] },
    ...exampleTriggerEnvelope,
  },
  polledNoChanges: false,
};
