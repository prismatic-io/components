import {
  OAuth2PkceMethod,
  OAuth2Type,
  oauth2Connection,
} from "@prismatic-io/spectral";

export const oauth21 = oauth2Connection({
  key: "oauth21",
  display: {
    label: "OAuth 2.1",
    description:
      "Authenticate using OAuth 2.1 with PKCE. For monday apps that use OAuth 2.1.",
  },
  oauth2Type: OAuth2Type.AuthorizationCode,
  oauth2PkceMethod: OAuth2PkceMethod.S256,
  inputs: {
    authorizeUrl: {
      label: "Authorize URL",
      placeholder: "Enter Authorize URL",
      type: "string",
      required: true,
      shown: false,
      comments: "The OAuth 2.1 Authorization URL for monday.",
      default: "https://auth.monday.com/oauth2/authorize",
    },
    tokenUrl: {
      label: "Token URL",
      placeholder: "Enter Token URL",
      type: "string",
      required: true,
      shown: false,
      comments: "The OAuth 2.1 Token URL for monday.",
      default: "https://auth.monday.com/oauth_ms/oauth/token",
    },
    scopes: {
      label: "Scopes",
      placeholder: "Enter OAuth scopes",
      type: "string",
      required: false,
      shown: true,
      comments:
        "Space-separated list of OAuth 2.1 permission scopes for monday. See [monday.com OAuth scopes](https://developer.monday.com/apps/docs/oauth#permission-scopes).",
      example: "me:read boards:read",
      default:
        "account:read assets:read boards:read boards:write me:read notifications:write tags:read teams:read updates:read updates:write users:read users:write webhooks:read webhooks:write workspaces:read workspaces:write",
    },
    clientId: {
      label: "Client ID",
      placeholder: "Enter Client ID",
      type: "string",
      required: true,
      shown: true,
      comments:
        "The Client ID from the monday.com OAuth application credentials.",
    },
    clientSecret: {
      label: "Client Secret",
      placeholder: "Enter Client Secret",
      type: "password",
      required: true,
      shown: true,
      comments:
        "The Client Secret from the monday.com OAuth application credentials.",
    },
  },
});
