import type { DateField, User } from "./common";

export interface ServiceRequest {
  issueId: string;
  issueKey: string;
  requestTypeId?: string;
  serviceDeskId?: string;
  summary?: string;
  description?: string;
  status?: { status: string; statusDate?: DateField };
  currentStatus?: { status: string; statusDate?: DateField };
  requestedBy?: User;
  reporter?: User;
  createdDate?: DateField;
  _links?: Record<string, unknown>;
  _expands?: string[];
}

export interface Comment {
  id: string;
  author?: User;
  body?: string;
  renderedBody?: { html?: string };
  created?: DateField;
  public?: boolean;
  _links?: Record<string, unknown>;
}

type ApprovalDecision = "approved" | "declined" | "pending";

export interface Approval {
  id: string;
  name: string;
  finalDecision: ApprovalDecision;
  canAnswerApproval: boolean;
  approvers?: {
    approver: User;
    approverDecision: ApprovalDecision;
  }[];
  createdDate?: DateField;
  completionDate?: DateField;
  _links?: Record<string, unknown>;
}

export interface SlaInformation {
  id: string;
  name: string;
  missedCount?: number;
  completedCycles?: {
    startTime?: DateField;
    stopTime?: DateField;
    breachTime?: DateField;
    breached?: boolean;
    goalDuration?: { millis?: number; friendly?: string };
    elapsedTime?: { millis?: number; friendly?: string };
    remainingTime?: { millis?: number; friendly?: string };
  }[];
  ongoingCycle?: {
    startTime?: DateField;
    breachTime?: DateField;
    paused?: boolean;
    withinCalendarHours?: boolean;
    goalDuration?: { millis?: number; friendly?: string };
    elapsedTime?: { millis?: number; friendly?: string };
    remainingTime?: { millis?: number; friendly?: string };
  };
}

export interface Transition {
  id: string;
  name: string;
}
