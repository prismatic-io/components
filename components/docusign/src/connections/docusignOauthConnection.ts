import { oauth2Connection, OAuth2Type } from "@prismatic-io/spectral";

export const docusignOauthConnection = oauth2Connection({
  key: "docusignOauthConnection",
  display: {
    label: "OAuth 2.0",
    description: "Authenticate requests using OAuth 2.0.",
  },
  oauth2Type: OAuth2Type.AuthorizationCode,
  inputs: {
    authorizeUrl: {
      label: "Authorize URL",
      placeholder: "Authorize URL",
      type: "string",
      required: true,
      shown: true,
      comments: "The OAuth 2.0 Authorization URL for the API",
      default: "https://account-d.docusign.com/oauth/auth",
      model: [
        {
          label: "Developer Environment",
          value: "https://account-d.docusign.com/oauth/auth",
        },
        {
          label: "Production Environment",
          value: "https://account.docusign.com/oauth/auth",
        },
      ],
    },
    tokenUrl: {
      label: "Token URL",
      placeholder: "Token URL",
      type: "string",
      required: true,
      shown: true,
      comments: "The OAuth 2.0 Token URL for the API",
      default: "https://account-d.docusign.com/oauth/token",
      model: [
        {
          label: "Developer Environment",
          value: "https://account-d.docusign.com/oauth/token",
        },
        {
          label: "Production Environment",
          value: "https://account.docusign.com/oauth/token",
        },
      ],
    },
    scopes: {
      label: "Scopes",
      placeholder: "Scopes",
      type: "string",
      required: true,
      shown: false,
      comments:
        "The OAuth scopes to request. The default 'signature' scope provides access to the eSignature REST API.",
      default: "signature",
    },
    clientId: {
      label: "Integration Key",
      placeholder: "Integration Key",
      type: "string",
      required: true,
      shown: true,
      comments:
        "The Integration Key of the DocuSign app, listed under My Apps & Keys in the DocuSign developer account.",
      example: "494dfeb9-cb69-4fe7-a816-051e4e2db503",
    },
    clientSecret: {
      label: "Secret Key",
      placeholder: "Secret Key",
      type: "password",
      required: true,
      shown: true,
      comments:
        "A Secret Key generated for the DocuSign app under My Apps & Keys in the DocuSign developer account.",
      example: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    },
    headers: {
      label: "Authorization Header",
      placeholder: "Authorization Header",
      type: "string",
      required: false,
      shown: true,
      comments:
        "Leave blank. The Integration Key and Secret Key are sent to DocuSign as a Basic Authorization header automatically. Connections that already supply a hand-built header keep working.",
      collection: "keyvaluelist",
    },
    useLiveEnvironment: {
      label: "Use Live Environment",
      placeholder: "Use Live Environment",
      type: "boolean",
      required: false,
      shown: true,
      comments:
        "When true, connects to DocuSign's production API instead of the developer sandbox.",
      default: "false",
    },
  },
});
