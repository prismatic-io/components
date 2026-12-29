import type { FalconActionResult, FalconListResult } from "../types";
const hostGroupExample = {
  id: "0123456789abcdef0123456789abcdef",
  name: "Finance Workstations",
  description: "All workstations belonging to the finance department",
  group_type: "dynamic",
  assignment_rule: "platform_name:'Windows'+tags:'FalconGroupingTags/Finance'",
  created_by: "analyst@example.com",
  created_timestamp: "2025-06-02T11:04:33Z",
  modified_by: "analyst@example.com",
  modified_timestamp: "2026-08-14T16:20:10Z",
};

export const listHostGroupsExamplePayload: FalconListResult = {
  data: {
    resources: [hostGroupExample],
    meta: {
      query_time: 0.018,
      pagination: { offset: 0, limit: 100, total: 1 },
    },
  },
};

export const getHostGroupExamplePayload: FalconActionResult = {
  data: { resources: [hostGroupExample] },
};

export const createHostGroupExamplePayload: FalconActionResult =
  getHostGroupExamplePayload;

export const updateHostGroupExamplePayload: FalconActionResult =
  getHostGroupExamplePayload;

export const deleteHostGroupExamplePayload: FalconActionResult = {
  data: {
    resources: ["0123456789abcdef0123456789abcdef"],
    errors: [],
  },
};

export const manageHostGroupMembersExamplePayload: FalconActionResult =
  getHostGroupExamplePayload;

export const listHostGroupMembersExamplePayload: FalconListResult = {
  data: {
    resources: [
      {
        device_id: "0123456789abcdef0123456789abcdef",
        cid: "0123456789abcdef0123456789abcdef",
        hostname: "FINANCE-WS-01",
        platform_name: "Windows",
        status: "normal",
      },
    ],
    meta: {
      query_time: 0.026,
      pagination: { offset: 0, limit: 100, total: 1 },
    },
  },
};
