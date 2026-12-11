import { onPremConnection } from "@prismatic-io/spectral";

export const ciscoCatalystCenterBasicAuth = onPremConnection({
  key: "ciscoCatalystCenterBasicAuth",
  display: {
    label: "Basic Authentication",
    description:
      "Authenticate to a Catalyst Center appliance with a username and password, directly or through an on-premise agent.",
  },
  inputs: {
    baseUrl: {
      label: "Base URL",
      placeholder: "Enter Catalyst Center base URL",
      type: "string",
      required: true,
      shown: true,
      comments:
        "The HTTPS address of the Catalyst Center appliance, without a trailing path. This is the same address used to reach the web UI.",
      example: "https://catalyst.example.com",
    },
    username: {
      label: "Username",
      placeholder: "Enter username",
      type: "string",
      required: true,
      shown: true,
      comments:
        "The Catalyst Center username. The account needs a role with API access, such as NETWORK-ADMIN-ROLE or OBSERVER-ROLE.",
      example: "api-user",
    },
    password: {
      label: "Password",
      placeholder: "Enter password",
      type: "password",
      required: true,
      shown: true,
      comments:
        "The password for the Catalyst Center username. It is exchanged for a session token that is valid for one hour, as described in [Catalyst Center authentication](https://developer.cisco.com/docs/catalyst-center/authentication/).",
      example: "s3cur3P@ssw0rd",
    },
    ignoreSslErrors: {
      label: "Ignore SSL Errors",
      type: "boolean",
      required: false,
      shown: true,
      comments:
        "When true, skips TLS certificate verification. Catalyst Center appliances often ship with a self-signed certificate. Leave this off unless the appliance presents a certificate that cannot be verified, since disabling verification removes protection against an intercepted connection.",
      default: "false",
    },
    host: {
      label: "Host",
      placeholder: "Enter on-premise agent host",
      type: "string",
      required: false,
      shown: false,
      comments:
        "The tunnel host the on-premise agent supplies. Leave empty for a direct connection.",
      example: "localhost",
      onPremControlled: true,
    },
    port: {
      label: "Port",
      placeholder: "Enter on-premise agent port",
      type: "string",
      required: false,
      shown: false,
      comments:
        "The tunnel port the on-premise agent supplies. Leave empty for a direct connection.",
      example: "443",
      onPremControlled: true,
    },
  },
});
