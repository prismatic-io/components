import type {
  FalconActionResult,
  FalconHydratedListResult,
  FalconResourcesResult,
} from "../types";
const alertExample = {
  composite_id:
    "0123456789abcdef0123456789abcdef:ind:0123456789abcdef:1234567890-12-1234567890",
  id: "ind:0123456789abcdef:1234567890-12-1234567890",
  cid: "0123456789abcdef0123456789abcdef",
  agent_id: "fedcba9876543210fedcba9876543210",
  aggregate_id: "aggind:0123456789abcdef:1234567890",
  product: "epp",
  type: "ldt",
  severity: 70,
  severity_name: "High",
  confidence: 80,
  status: "new",
  tactic: "Defense Evasion",
  tactic_id: "TA0005",
  technique: "Masquerading",
  technique_id: "T1036",
  pattern_id: 10136,
  mitre_attack: [
    {
      pattern_id: 10136,
      tactic: "Defense Evasion",
      tactic_id: "TA0005",
      technique: "Masquerading",
      technique_id: "T1036",
    },
  ],
  tags: ["fc/offense/finance"],
  scenario: "suspicious_activity",
  device: {
    device_id: "0123456789abcdef0123456789abcdef",
    hostname: "FINANCE-WS-01",
    platform_name: "Windows",
  },
  filename: "invoice.doc.exe",
  filepath:
    "\\Device\\HarddiskVolume3\\Users\\jdoe\\Downloads\\invoice.doc.exe",
  sha256: "b5bb9d8014a0f9b1d61e21e796d78dccdf1352f23cd32812f4850b878ae4944c",
  timestamp: "2026-08-30T22:14:05Z",
  crawled_timestamp: "2026-08-30T22:19:41Z",
  created_timestamp: "2026-08-30T22:14:07Z",
  updated_timestamp: "2026-08-31T08:02:19Z",
  assigned_to_name: "Priya Raman",
};

export const listAlertsExamplePayload: FalconHydratedListResult = {
  data: {
    resources: [alertExample],
    ids: [alertExample.composite_id],
    meta: {
      query_time: 0.081,
      pagination: { offset: 0, limit: 100, total: 1 },
    },
  },
};

export const getAlertsExamplePayload: FalconResourcesResult = {
  data: { resources: [alertExample] },
};

export const updateAlertsExamplePayload: FalconActionResult = {
  data: {
    errors: [],
    meta: {
      query_time: 0.037,
      powered_by: "detectsapi",
      trace_id: "01234567-89ab-cdef-0123-456789abcdef",
    },
  },
};
