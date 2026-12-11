export interface ExecutionStatus {
  status?: string;
  bapiName?: string;
  bapiExecutionId?: string;
  startTime?: string;
  endTime?: string;
  timeDuration?: number;
  bapiError?: string;
  bapiKey?: string;
}

export interface CatalystCenterTask {
  id: string;
  rootId?: string;
  isError?: boolean;
  progress?: string;
  errorCode?: string;
  failureReason?: string;
  serviceType?: string;
  startTime?: number;
  endTime?: number;
  data?: string;
}
