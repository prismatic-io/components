import { OAuth2Type, oauth2Connection } from "@prismatic-io/spectral";

export const googleConnection = oauth2Connection({
  oauth2Type: OAuth2Type.AuthorizationCode,
  key: "oauth2",
  display: {
    label: "OAuth 2.0",
    description: "Authenticate using OAuth 2.0.",
  },
  inputs: {
    authorizeUrl: {
      label: "Authorize URL",
      placeholder: "Enter OAuth 2.0 Authorization URL",
      type: "string",
      required: true,
      shown: false,
      comments: "The OAuth 2.0 Authorization URL for Google Calendar API.",
      default:
        "https://accounts.google.com/o/oauth2/v2/auth?access_type=offline&prompt=consent",
    },
    tokenUrl: {
      label: "Token URL",
      placeholder: "Enter OAuth 2.0 Token URL",
      type: "string",
      required: true,
      shown: false,
      comments: "The OAuth 2.0 Token URL for Google Calendar API.",
      default: "https://oauth2.googleapis.com/token",
    },
    scopes: {
      label: "Scopes",
      placeholder: "Enter OAuth scopes (space-delimited)",
      type: "string",
      required: false,
      shown: true,
      comments:
        "Space-delimited list of OAuth 2.0 scopes. See [Google Calendar API scopes](https://developers.google.com/workspace/calendar/api/auth) for available options.",
      default: "https://www.googleapis.com/auth/calendar",
    },
    clientId: {
      label: "Client ID",
      placeholder: "Enter Client ID",
      type: "string",
      required: true,
      shown: true,
      comments:
        "The Client ID from the Google Cloud Console OAuth 2.0 credentials. See [Create access credentials](https://developers.google.com/workspace/guides/create-credentials).",
      example:
        "123456789012-abc123def456ghi789jkl012mno345pq.apps.googleusercontent.com",
    },
    clientSecret: {
      label: "Client Secret",
      placeholder: "Enter Client Secret",
      type: "password",
      required: true,
      shown: true,
      comments:
        "The Client Secret from the Google Cloud Console OAuth 2.0 credentials. See [Create access credentials](https://developers.google.com/workspace/guides/create-credentials).",
      example: "GOCSPX-abcd1234efgh5678ijkl",
    },
  },
});
