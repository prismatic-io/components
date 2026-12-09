import type { OpsAlertSummary } from "./opsAlerts";
import type { ServiceRequest } from "./request";

export interface PollingState extends Record<string, unknown> {
  lastPolledAt?: string;
}

export type ServiceRequestChangesObject = ServiceRequest[];

export interface ServiceRequestChange {
  changeType: "created";
  record: ServiceRequest;
}

export type OpsAlertChangesObject = OpsAlertSummary[];

export interface OpsAlertChange {
  changeType: "created";
  record: OpsAlertSummary;
}
