import type { FalconActionResult, FalconListResult } from "../types";
const vulnerabilityExample = {
  id: "0123456789abcdef0123456789abcdef_0123456789abcdef0123456789abcdef",
  cid: "0123456789abcdef0123456789abcdef",
  aid: "0123456789abcdef0123456789abcdef",
  status: "open",
  created_timestamp: "2026-07-14T03:12:55Z",
  updated_timestamp: "2026-08-31T04:00:11Z",
  cve: {
    id: "CVE-2026-11234",
    base_score: 9.8,
    severity: "CRITICAL",
    exprt_rating: "HIGH",
    description: "Remote code execution in an unauthenticated network service",
    published_date: "2026-07-01T00:00:00Z",
  },
  host_info: {
    hostname: "web-prod-03",
    platform: "Linux",
    os_version: "Ubuntu 24.04",
    local_ip: "10.4.30.17",
    machine_domain: "corp.example.com",
    ou: "Servers",
    site_name: "Default-First-Site-Name",
    system_manufacturer: "Dell Inc.",
  },
  apps: [
    {
      product_name_normalized: "OpenSSL",
      product_name_version: "OpenSSL 3.0.2",
      vendor_normalized: "OpenSSL Software Foundation",
      remediation: { ids: ["0123456789abcdef0123456789abcdef"] },
    },
  ],
};

export const listVulnerabilitiesExamplePayload: FalconListResult = {
  data: {
    resources: [vulnerabilityExample],
    meta: {
      query_time: 0.211,
      pagination: { limit: 100, total: 1, after: "eyJvZmZzZXQiOjEwMH0" },
    },
  },
};

export const getVulnerabilitiesExamplePayload: FalconActionResult = {
  data: { resources: [vulnerabilityExample] },
};

export const getRemediationsExamplePayload: FalconActionResult = {
  data: {
    resources: [
      {
        id: "0123456789abcdef0123456789abcdef",
        title: "Update OpenSSL to 3.0.13 or later",
        action: "Apply the vendor security update",
        reference: "https://ubuntu.com/security/notices",
        link: "https://ubuntu.com/security/notices",
        provider: "Ubuntu",
        type: "Vendor Fix",
        vendor_url: "https://ubuntu.com/security/notices",
      },
    ],
  },
};
