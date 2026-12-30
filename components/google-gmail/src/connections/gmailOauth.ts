import { oauth2Connection, OAuth2Type } from "@prismatic-io/spectral";

export const gmailOauth = oauth2Connection({
  key: "oauth2",
  display: {
    label: "OAuth 2.0",
    description: "Authenticate using OAuth 2.0.",
    icons: {
      oauth2ConnectionIconPath: "oauth-button.png",
    },
  },
  oauth2Type: OAuth2Type.AuthorizationCode,
  inputs: {
    authorizeUrl: {
      label: "Authorize URL",
      placeholder: "Enter Authorize URL",
      type: "string",
      required: true,
      shown: false,
      comments: "OAuth 2.0 authorization URL for Gmail authentication.",
      default: "https://accounts.google.com/o/oauth2/v2/auth?access_type=offline&prompt=consent",
      example: "https://accounts.google.com/o/oauth2/v2/auth?access_type=offline&prompt=consent",
    },
    tokenUrl: {
      label: "Token URL",
      placeholder: "Enter Token URL",
      type: "string",
      required: true,
      shown: false,
      comments: "OAuth 2.0 token URL for Gmail authentication.",
      default: "https://oauth2.googleapis.com/token",
      example: "https://oauth2.googleapis.com/token",
    },
    scopes: {
      label: "Scopes",
      placeholder: "Enter OAuth scopes (space-separated)",
      type: "string",
      required: true,
      comments:
        "Space-separated list of OAuth permission scopes. See [Gmail API scopes](https://developers.google.com/workspace/gmail/api/auth/scopes) for available scopes.",
      default: "https://mail.google.com/ https://www.googleapis.com/auth/pubsub",
      example:
        "https://www.googleapis.com/auth/gmail.readonly https://www.googleapis.com/auth/gmail.send",
    },
    clientId: {
      label: "Client ID",
      placeholder: "Enter Client ID",
      type: "string",
      required: true,
      comments:
        "The Client ID from the Google Cloud Console. Navigate to APIs & Services > Credentials to find this value. See [Create access credentials](https://developers.google.com/workspace/guides/create-credentials).",
      example: "123456789012-abc123def456ghi789jkl012mno345pqr.apps.googleusercontent.com",
    },
    clientSecret: {
      label: "Client Secret",
      placeholder: "Enter Client Secret",
      type: "password",
      required: true,
      comments:
        "The Client Secret from the Google Cloud Console. Navigate to APIs & Services > Credentials to find this value. See [Create access credentials](https://developers.google.com/workspace/guides/create-credentials).",
    },
  },
});
