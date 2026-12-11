import type { CatalystCenterTask, ExecutionStatus } from "../types";
import { listEnvelope } from "../utils";

const exampleTask: CatalystCenterTask = {
  id: "85c95140-50fc-4a57-994d-db58d3afe6b3",
  rootId: "85c95140-50fc-4a57-994d-db58d3afe6b3",
  isError: false,
  progress: "Device added successfully",
  serviceType: "Inventory Service",
  startTime: 1735689600000,
  endTime: 1735689612000,
  data: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
};

const exampleExecutionStatus: ExecutionStatus & Record<string, unknown> = {
  bapiKey: "e7b1-1a2b-4c3d-9e8f",
  bapiName: "Create Site",
  bapiExecutionId: "c9d0e1f2-a3b4-4567-8c8d-9e0f1a2b3c4d",
  startTime: "Mon Sep 01 14:02:11 UTC 2026",
  startTimeEpoch: 1788271331000,
  endTime: "Mon Sep 01 14:02:14 UTC 2026",
  endTimeEpoch: 1788271334000,
  timeDuration: 3120,
  status: "SUCCESS",
  runtimeInstanceId: "6d1f0c3a-2b8e-4f7a-9c5d-1e2f3a4b5c6d",
};

export const getTaskExamplePayload = {
  data: { response: exampleTask, version: "1.0" },
};

export const getTaskTreeExamplePayload = {
  data: listEnvelope([exampleTask]),
};

export const getExecutionStatusExamplePayload = {
  data: exampleExecutionStatus,
};
