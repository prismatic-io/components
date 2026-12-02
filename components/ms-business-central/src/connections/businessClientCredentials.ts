import { OAuth2Type, oauth2Connection } from "@prismatic-io/spectral";

export const businessClientCredentials = oauth2Connection({
  key: "businessCentralClientCredentials",
  display: {
    label: "OAuth 2.0 Client Credentials",
    description: "Authenticate using OAuth 2.0 Client Credentials",
  },
  oauth2Type: OAuth2Type.ClientCredentials,
  inputs: {
    webApiUrl: {
      label: "Web API URL",
      placeholder: "Enter Web API URL",
      type: "string",
      required: true,
      shown: true,
      comments:
        "The Microsoft Business Central Web API URL, made of the tenant domain and the environment name. See [Endpoints for the APIs](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/api-reference/v2.0/endpoints-apis-for-dynamics).",
      example: "https://api.businesscentral.dynamics.com/v2.0/<TENANT_DOMAIN>/<ENVIRONMENT>",
    },
    tokenUrl: {
      label: "Token URL",
      placeholder: "Enter Token URL",
      type: "string",
      required: true,
      shown: true,
      comments: "The OAuth 2.0 Token URL. Found in Azure Portal > App registrations > Endpoints.",
      example:
        "https://login.microsoftonline.com/00000000-0000-0000-0000-000000000000/oauth2/v2.0/token",
    },
    scopes: {
      label: "Scopes",
      placeholder: "Enter OAuth scopes",
      type: "string",
      required: true,
      shown: true,
      comments: "The Business Central API URL with '/.default' appended.",
      example: "https://api.businesscentral.dynamics.com/.default",
      default: "https://api.businesscentral.dynamics.com/.default",
    },
    clientId: {
      label: "Client ID",
      placeholder: "Enter Client ID",
      type: "string",
      required: true,
      shown: true,
      comments:
        "The Client ID generated when an app is registered in Azure Portal. Found in App registrations > Overview.",
      example: "12345678-1234-1234-1234-123456789abc",
    },
    clientSecret: {
      label: "Client Secret Value",
      placeholder: "Enter Client Secret Value",
      type: "password",
      required: true,
      shown: true,
      comments:
        "The Client Secret value from Azure Portal. Found in App registrations > Certificates & secrets.",
    },
  },
});
