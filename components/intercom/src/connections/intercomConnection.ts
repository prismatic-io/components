import { OAuth2Type, oauth2Connection } from "@prismatic-io/spectral";

const apiVersion = {
  label: "API Version",
  placeholder: "Enter API version",
  type: "string",
  required: false,
  shown: true,
  comments:
    "The Intercom API version to send with every request, such as 2.15. Leave blank to use the version selected for the app in the Intercom Developer Hub. See the [API changelog](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/api-changelog) for the available versions.",
  example: "2.15",
} as const;

const region = {
  label: "Region",
  type: "string",
  required: false,
  shown: true,
  comments:
    "The region where the Intercom workspace is hosted. Leave as United States unless the workspace is hosted in Europe or Australia. See the [API reference](https://developers.intercom.com/docs/references/rest-api/api.intercom.io) for the regional servers. The authorization page uses the United States host, so for a workspace in Europe or Australia, sign in with an email and password rather than Google.",
  default: "us",
  model: [
    { label: "United States", value: "us" },
    { label: "Europe", value: "eu" },
    { label: "Australia", value: "au" },
  ],
} as const;

export const intercomConnection = oauth2Connection({
  key: "intercom",
  display: {
    label: "OAuth 2.0",
    description: "Authenticate using OAuth 2.0.",
  },
  oauth2Type: OAuth2Type.AuthorizationCode,
  inputs: {
    authorizeUrl: {
      label: "Authorize URL",
      type: "string",
      required: true,
      shown: false,
      default: "https://app.intercom.com/oauth",
      comments: "Authorization URL for Intercom",
    },
    tokenUrl: {
      label: "Token URL",
      type: "string",
      required: true,
      shown: false,
      default: "https://api.intercom.io/auth/eagle/token",
      comments: "Token URL for Intercom",
    },
    scopes: {
      label: "Scopes",
      type: "string",
      required: false,
      shown: false,
      default: "",
      comments: "Space delimited scopes",
    },
    clientId: {
      label: "Client ID",
      type: "string",
      required: true,
      comments:
        "The Client ID of the Intercom app, found on the **Basic Information** page for the app in the Developer Hub. See [Setting up OAuth](https://developers.intercom.com/docs/build-an-integration/learn-more/authentication/setting-up-oauth).",
    },
    clientSecret: {
      label: "Client Secret",
      type: "password",
      required: true,
      comments:
        "The Client Secret of the Intercom app, found on the **Basic Information** page for the app in the Developer Hub. See [Setting up OAuth](https://developers.intercom.com/docs/build-an-integration/learn-more/authentication/setting-up-oauth).",
    },
    apiVersion,
    region,
  },
});
