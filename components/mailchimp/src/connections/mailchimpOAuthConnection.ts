import { oauth2Connection, OAuth2Type } from "@prismatic-io/spectral";

export const mailchimpOAuthConnection = oauth2Connection({
  oauth2Type: OAuth2Type.AuthorizationCode,
  key: "oauth2",
  display: {
    label: "OAuth 2.0",
    description: "Authenticate using OAuth 2.0",
  },
  inputs: {
    authorizeUrl: {
      label: "Authorize URL",
      placeholder: "Enter authorization URL",
      type: "string",
      required: true,
      shown: false,
      comments: "The OAuth 2.0 Authorization URL for Mailchimp.",
      default: "https://login.mailchimp.com/oauth2/authorize",
    },
    tokenUrl: {
      label: "Token URL",
      placeholder: "Enter token URL",
      type: "string",
      required: true,
      shown: false,
      comments: "The OAuth 2.0 Token URL for Mailchimp.",
      default: "https://login.mailchimp.com/oauth2/token",
    },
    scopes: {
      label: "Scopes",
      placeholder: "Enter OAuth scopes",
      type: "string",
      required: false,
      shown: false,
      comments: "Mailchimp does not support granular scopes. Leave empty.",
      default: "",
    },
    clientId: {
      label: "Client ID",
      placeholder: "Enter client ID",
      type: "string",
      required: true,
      shown: true,
      comments:
        "The Client ID of the Mailchimp OAuth app. Find it in the Mailchimp account under Account > Extras > API Keys > OAuth 2.0; see [Set up an OAuth app](https://mailchimp.com/developer/marketing/build/start-developing/set-up-an-oauth-app).",
      example: "123456789012",
    },
    clientSecret: {
      label: "Client Secret",
      placeholder: "Enter client secret",
      type: "password",
      required: true,
      shown: true,
      comments:
        "The Client Secret of the Mailchimp OAuth app. Keep this value secure.",
      example: "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5",
    },
    debugRequest: {
      label: "Debug Request (Deprecated)",
      type: "boolean",
      required: false,
      shown: false,
      comments:
        "Has no effect. Turn on debug mode for the instance to log request details; the credential is redacted.",
      default: "false",
    },
  },
});
