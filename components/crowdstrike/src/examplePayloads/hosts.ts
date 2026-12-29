import type { FalconActionResult, FalconListResult } from "../types";
import { ENTITIES_DEVICES_V2 } from "../constants";
const deviceExample = {
  device_id: "0123456789abcdef0123456789abcdef",
  cid: "0123456789abcdef0123456789abcdef",
  agent_version: "7.20.19207.0",
  hostname: "FINANCE-WS-01",
  platform_name: "Windows",
  os_version: "Windows 11",
  system_manufacturer: "Dell Inc.",
  local_ip: "10.4.12.88",
  external_ip: "203.0.113.24",
  mac_address: "00-1a-2b-3c-4d-5e",
  status: "normal",
  first_seen: "2025-03-11T14:22:08Z",
  last_seen: "2026-08-31T09:41:52Z",
  tags: ["FalconGroupingTags/Finance"],
  groups: ["0123456789abcdef0123456789abcdef"],
  reduced_functionality_mode: "no",
};

export const listHostsExamplePayload: FalconListResult = {
  data: {
    resources: [deviceExample],
    meta: {
      query_time: 0.042,
      pagination: { offset: "", limit: 100, total: 1, next: "" },
    },
  },
};

export const getHostDetailsExamplePayload: FalconActionResult = {
  data: { resources: [deviceExample] },
};

const hostActionResult = (): FalconActionResult => ({
  data: {
    resources: [
      { id: "0123456789abcdef0123456789abcdef", path: ENTITIES_DEVICES_V2 },
    ],
    errors: [],
  },
});

export const containHostExamplePayload: FalconActionResult = hostActionResult();

export const liftHostContainmentExamplePayload: FalconActionResult =
  hostActionResult();

export const hideHostExamplePayload: FalconActionResult = hostActionResult();

export const unhideHostExamplePayload: FalconActionResult = hostActionResult();

export const updateHostTagsExamplePayload: FalconActionResult = {
  data: {
    resources: [
      {
        device_id: "0123456789abcdef0123456789abcdef",
        updated: true,
      },
    ],
  },
};

export const getHostOnlineStateExamplePayload: FalconActionResult = {
  data: {
    resources: [
      {
        id: "0123456789abcdef0123456789abcdef",
        state: "online",
        last_seen: "2026-08-31T09:41:52Z",
      },
    ],
  },
};
