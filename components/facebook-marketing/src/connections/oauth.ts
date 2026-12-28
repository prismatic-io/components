import { OAuth2Type, oauth2Connection } from "@prismatic-io/spectral";
import { DEFAULT_VERSION } from "../constants";

export const oauth = oauth2Connection({
  key: "oauth",
  display: {
    label: "OAuth 2.0",
    description: "Authenticate using OAuth 2.0 authorization code flow",
  },
  oauth2Type: OAuth2Type.AuthorizationCode,

  inputs: {
    authorizeUrl: {
      label: "Authorize URL",
      type: "string",
      required: true,
      shown: true,
      comments: "Provide a valid authURL for Meta Ads",
      default: `https://www.facebook.com/v${DEFAULT_VERSION}.0/dialog/oauth`,
    },
    tokenUrl: {
      label: "Token URL",
      type: "string",
      required: true,
      shown: true,
      comments: "Provide a valid Meta Ads version to complete the Token URL",
      default: `https://graph.facebook.com/v${DEFAULT_VERSION}.0/oauth/access_token`,
    },
    clientId: {
      label: "App Id",
      type: "string",
      required: true,
      shown: true,
      comments: "Provide the App Id that was generated from your Meta Ads App.",
      example: "1233096058094633",
    },
    clientSecret: {
      label: "App Secret",
      type: "password",
      required: true,
      shown: true,
      comments:
        "Provide the App Secret that was generated from your Meta Ads App.",
      example: "7699008007296c1689ddd30b0cf7c924",
    },
    scopes: {
      label: "Scopes",
      type: "string",
      required: true,
      shown: true,
      comments:
        "Provide a valid list of scopes. A list per use case is provided on the Meta Ads docs: https://developers.facebook.com/docs/marketing-api/overview/authorization/",
      default:
        "ads_read ads_management pages_show_list leads_retrieval page_events pages_read_user_content public_profile",
    },
    sendAppSecretProof: {
      label: "Send App Secret Proof",
      type: "boolean",
      required: false,
      shown: true,
      comments:
        "Enable this if your Facebook app has 'Require App Secret' turned on. When enabled, every Graph API request includes an appsecret_proof parameter computed from the access token and your App Secret.",
      default: "false",
    },
  },
});
