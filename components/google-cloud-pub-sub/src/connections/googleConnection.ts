import { OAuth2Type, oauth2Connection } from "@prismatic-io/spectral";

export const googleConnection = oauth2Connection({
  key: "oauth2",
  display: {
    label: "OAuth2",
    description: "Authenticate using OAuth 2.0.",
  },
  oauth2Type: OAuth2Type.AuthorizationCode,
  inputs: {
    authorizeUrl: {
      label: "Authorize URL",
      placeholder: "Enter authorization URL",
      type: "string",
      required: true,
      shown: false,
      comments: "The authorization URL for Google Cloud Pub/Sub OAuth 2.0.",
      default: "https://accounts.google.com/o/oauth2/v2/auth?access_type=offline&prompt=consent",
    },
    tokenUrl: {
      label: "Token URL",
      placeholder: "Enter token URL",
      type: "string",
      required: true,
      shown: false,
      comments: "The token URL for Google Cloud Pub/Sub OAuth 2.0.",
      default: "https://oauth2.googleapis.com/token",
    },
    scopes: {
      label: "Scopes",
      placeholder: "Enter space-separated OAuth scopes",
      type: "string",
      required: true,
      shown: true,
      comments:
        "Space-delimited list of OAuth 2.0 scopes. See [OAuth 2.0 Scopes for Google APIs](https://developers.google.com/identity/protocols/oauth2/scopes#pubsub) for more information.",
      default:
        "https://www.googleapis.com/auth/cloud-platform https://www.googleapis.com/auth/pubsub",
    },
    clientId: {
      label: "Client ID",
      placeholder: "Enter Client ID",
      type: "string",
      required: true,
      shown: true,
      comments: "The Client ID from the Google Cloud OAuth 2.0 credentials.",
      example: "123456789012-abcdefghijklmnopqrstuvwxyz123456.apps.googleusercontent.com",
    },
    clientSecret: {
      label: "Client Secret",
      placeholder: "Enter Client Secret",
      type: "password",
      required: true,
      shown: true,
      comments: "The Client Secret from the Google Cloud OAuth 2.0 credentials.",
      example: "GOCSPX-abcdefghijklmnopqrstuvwxyz",
    },
  },
});
