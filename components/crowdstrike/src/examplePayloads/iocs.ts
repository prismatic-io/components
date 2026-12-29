import type { FalconActionResult, FalconListResult } from "../types";
const iocExample = {
  id: "0123456789abcdef0123456789abcdef",
  type: "sha256",
  value: "b5bb9d8014a0f9b1d61e21e796d78dccdf1352f23cd32812f4850b878ae4944c",
  action: "prevent",
  severity: "high",
  platforms: ["windows"],
  description:
    "Hash observed in a phishing campaign targeting the finance team",
  metadata: { filename: "invoice.doc.exe" },
  applied_globally: true,
  host_groups: [],
  expiration: "2026-12-31T23:59:59Z",
  deleted: false,
  from_parent: false,
  created_by: "analyst@example.com",
  created_on: "2026-08-30T22:31:12Z",
  modified_by: "analyst@example.com",
  modified_on: "2026-08-31T08:05:44Z",
};

export const listIocsExamplePayload: FalconListResult = {
  data: {
    resources: [iocExample],
    meta: {
      query_time: 0.031,
      pagination: { offset: 0, limit: 100, total: 1 },
    },
  },
};

export const getIocExamplePayload: FalconActionResult = {
  data: { resources: [iocExample] },
};

export const createIocExamplePayload: FalconActionResult = getIocExamplePayload;

export const updateIocExamplePayload: FalconActionResult = getIocExamplePayload;

export const deleteIocExamplePayload: FalconActionResult = {
  data: {
    resources: ["0123456789abcdef0123456789abcdef"],
    errors: [],
  },
};

export const getIocDeviceCountExamplePayload: FalconActionResult = {
  data: {
    resources: [
      {
        type: "sha256",
        value:
          "b5bb9d8014a0f9b1d61e21e796d78dccdf1352f23cd32812f4850b878ae4944c",
        device_count: 3,
      },
    ],
  },
};
