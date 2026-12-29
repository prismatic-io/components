import { OAuth2Type, oauth2Connection } from "@prismatic-io/spectral";
import { TOKEN_URL_CHOICES } from "../constants";

export const oauth2ClientCredentials = oauth2Connection({
  key: "oauth2ClientCredentials",
  display: {
    label: "OAuth 2.0 Client Credentials",
    description:
      "Authenticate with an API client using the OAuth 2.0 client credentials flow",
  },
  oauth2Type: OAuth2Type.ClientCredentials,
  inputs: {
    tokenUrl: {
      label: "Falcon Cloud Region",
      placeholder: "Select the Falcon cloud region",
      type: "string",
      required: true,
      shown: true,
      comments:
        "The regional cloud the Falcon tenant lives in. Requests sent to another region fail authentication rather than redirecting.",
      example: TOKEN_URL_CHOICES[0].value,
      default: TOKEN_URL_CHOICES[0].value,
      model: TOKEN_URL_CHOICES,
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
    scopes: {
      label: "Scopes",
      placeholder: "Leave empty",
      type: "string",
      required: false,
      shown: false,
      comments:
        "Not used by CrowdStrike. Scopes are granted to the API client in the Falcon console rather than requested at token time.",
      default: "",
    },
  },
});
