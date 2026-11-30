import { OAuth2Type, oauth2Connection } from "@prismatic-io/spectral";
import { ConnectionKeys } from "ms-utils";

export const oauth = oauth2Connection({
  key: ConnectionKeys.SharedOauth,
  display: {
    description: "Authenticate requests to Microsoft OneDrive using OAuth 2.0.",
    label: "OAuth 2.0",
  },
  oauth2Type: OAuth2Type.AuthorizationCode,
  inputs: {
    authorizeUrl: {
      label: "Authorize URL",
      placeholder: "Enter Authorize URL",
      type: "string",
      required: true,
      shown: true,
      comments: "The OAuth 2.0 Authorization URL for Microsoft OneDrive.",
      default: "https://login.microsoftonline.com/common/oauth2/v2.0/authorize",
    },
    tokenUrl: {
      label: "Token URL",
      placeholder: "Enter Token URL",
      type: "string",
      required: true,
      shown: true,
      comments: "The OAuth 2.0 Token URL for Microsoft OneDrive.",
      default: "https://login.microsoftonline.com/common/oauth2/v2.0/token",
    },
    scopes: {
      label: "Scopes",
      placeholder: "Enter scopes",
      type: "string",
      required: false,
      shown: true,
      comments:
        "Space-separated list of Microsoft Graph permission scopes. Scopes are configured on the Azure AD application registration. [Learn more](https://learn.microsoft.com/en-us/graph/permissions-reference).",
      default:
        "https://graph.microsoft.com/Files.Read https://graph.microsoft.com/Files.ReadWrite https://graph.microsoft.com/Sites.ReadWrite.All offline_access",
    },
    clientId: {
      label: "Client ID",
      placeholder: "Enter Client ID",
      type: "string",
      required: true,
      shown: true,
      comments:
        "The Application (client) ID from the Azure AD app registration. [Learn more](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app).",
      example: "12345678-1234-1234-1234-123456789012",
    },
    clientSecret: {
      label: "Client Secret",
      placeholder: "Enter Client Secret",
      type: "password",
      required: true,
      shown: true,
      comments:
        "The client secret value generated in the Azure AD app registration. [Learn more](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app).",
    },
    source: {
      label: "Source",
      placeholder: "Enter source",
      type: "string",
      required: true,
      shown: false,
      example: "OneDrive",
      default: "OneDrive",
    },
  },
});
