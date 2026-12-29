export const selectHostGroupExamplePayload = {
  result: [
    {
      label: "Finance Workstations (dynamic)",
      key: "0123456789abcdef0123456789abcdef",
    },
    {
      label: "All Windows Servers (dynamic)",
      key: "fedcba9876543210fedcba9876543210",
    },
  ],
};

export const selectHostExamplePayload = {
  result: [
    {
      label: "FINANCE-WS-01 (Windows)",
      key: "0123456789abcdef0123456789abcdef",
    },
    { label: "web-prod-03 (Linux)", key: "fedcba9876543210fedcba9876543210" },
  ],
};

const bareStringPicklist = (values: string[]) => ({
  result: values.map((value) => ({ label: value, key: value })),
});

export const selectIocTypeExamplePayload = bareStringPicklist([
  "sha256",
  "md5",
  "domain",
  "ipv4",
  "ipv6",
]);

export const selectIocPlatformExamplePayload = bareStringPicklist([
  "windows",
  "mac",
  "linux",
]);

export const selectIocSeverityExamplePayload = bareStringPicklist([
  "informational",
  "low",
  "medium",
  "high",
  "critical",
]);
