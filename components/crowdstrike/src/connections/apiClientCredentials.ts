import { connection } from "@prismatic-io/spectral";
import { REGION_CHOICES } from "../constants";

export const apiClientCredentials = connection({
  key: "apiClientCredentials",
  display: {
    label: "API Client Credentials",
    description:
      "Authenticate with an API client ID and secret, with optional MSSP member CID scoping",
  },
  inputs: {
    baseUrl: {
      label: "Falcon Cloud Region",
      placeholder: "Select the Falcon cloud region",
      type: "string",
      required: true,
      shown: true,
      comments:
        "The regional cloud the Falcon tenant lives in. Requests sent to another region fail authentication rather than redirecting.",
      example: REGION_CHOICES[0].value,
      default: REGION_CHOICES[0].value,
      model: REGION_CHOICES,
    },
    clientId: {
      label: "Client ID",
      placeholder: "Enter an API client ID",
      type: "string",
      required: true,
      shown: true,
      comments:
        "The API client ID. Create one in the Falcon console under Support and resources, API clients and keys. See [Falcon API credentials](https://developer.crowdstrike.com/falcon-mcp/getting-started/credentials/) for the steps.",
      example: "0123456789abcdef0123456789abcdef",
    },
    clientSecret: {
      label: "Client Secret",
      placeholder: "Enter an API client secret",
      type: "password",
      required: true,
      shown: true,
      comments:
        "The API client secret. Shown only once, when the API client is created.",
    },
    memberCid: {
      label: "Member CID",
      placeholder: "Enter a member customer ID",
      type: "string",
      required: false,
      shown: true,
      comments:
        "For MSSP parent tenants only. Scopes the issued token to act on behalf of this member customer ID (the CID of a member tenant managed through Falcon Flight Control). Leave empty to operate on the parent tenant.",
      example: "1234567890abcdef1234567890abcdef",
    },
  },
});
