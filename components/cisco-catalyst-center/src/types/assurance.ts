import type {
  AssuranceIssueStatus,
  IssuePriority,
  IssueStatus,
} from "../constants";
import type { IntentApiResponse } from "./common";

export interface AssuranceIssue {
  issueId: string;
  name?: string;
  siteId?: string;
  deviceId?: string;
  deviceRole?: string;
  aiDriven?: string;
  clientMac?: string;
  issue_occurence_count?: number;
  status?: IssueStatus | string;
  priority?: IssuePriority | string;
  category?: string;
  last_occurence_time?: number;
  [key: string]: unknown;
}

export interface AssuranceIssueDetail {
  issueId: string;
  name?: string;
  description?: string;
  summary?: string;
  priority?: IssuePriority | string;
  severity?: string;
  status?: AssuranceIssueStatus | string;
  category?: string;
  deviceType?: string;
  entityType?: string;
  entityId?: string;
  siteId?: string;
  siteName?: string;
  siteHierarchy?: string;
  isGlobal?: boolean;
  firstOccurredTime?: number;
  mostRecentOccurredTime?: number;
  [key: string]: unknown;
}

export interface IssuePollingState {
  cursor: number;
  seenIssueIds: string[];
}

export interface IssueChange {
  changeType: "created";
  record: AssuranceIssueDetail;
}

interface NetworkHealthEntry {
  time?: string;
  healthScore?: number;
  totalCount?: number;
  goodCount?: number;
  noHealthCount?: number;
  unmonCount?: number;
  fairCount?: number;
  badCount?: number;
  maintenanceModeCount?: number;
  entity?: string;
  timeinMillis?: number;
}

interface NetworkHealthDistribution {
  category?: string;
  totalCount?: number;
  healthScore?: number;
  goodPercentage?: number;
  badPercentage?: number;
  fairPercentage?: number;
  noHealthPercentage?: number;
  unmonPercentage?: number;
  goodCount?: number;
  badCount?: number;
  fairCount?: number;
  noHealthCount?: number;
  unmonCount?: number;
  thirdPartyDeviceCount?: number;
}

export interface NetworkHealthResponse
  extends IntentApiResponse<NetworkHealthEntry[]> {
  measuredBy?: string;
  latestMeasuredByEntity?: string;
  latestHealthScore?: number;
  monitoredDevices?: number;
  monitoredHealthyDevices?: number;
  monitoredUnHealthyDevices?: number;
  unMonitoredDevices?: number;
  noHealthDevices?: number;
  totalDevices?: number;
  monitoredPoorHealthDevices?: number;
  monitoredFairHealthDevices?: number;
  healthContributingDevices?: number;
  healthDistirubution?: NetworkHealthDistribution[];
}

interface IssueEnrichmentDetail {
  issueId?: string;
  issueSource?: string;
  issueCategory?: string;
  issueName?: string;
  issueDescription?: string;
  issueEntity?: string;
  issueEntityValue?: string;
  issueSeverity?: string;
  issuePriority?: string;
  issueSummary?: string;
  issueTimestamp?: number;
  suggestedActions?: unknown[];
  impactedHosts?: unknown[];
}

export interface IssueEnrichmentResponse {
  issueDetails?: {
    issue?: IssueEnrichmentDetail[];
  };
}
