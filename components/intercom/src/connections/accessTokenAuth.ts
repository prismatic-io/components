import { connection } from "@prismatic-io/spectral";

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
    "The region where the Intercom workspace is hosted. Leave as United States unless the workspace is hosted in Europe or Australia. See the [API reference](https://developers.intercom.com/docs/references/rest-api/api.intercom.io) for the regional servers.",
  default: "us",
  model: [
    { label: "United States", value: "us" },
    { label: "Europe", value: "eu" },
    { label: "Australia", value: "au" },
  ],
} as const;

export const accessTokenAuth = connection({
  key: "intercomAccesssToken",
  display: {
    label: "Access Token",
    description: "Authenticate requests to Intercom using an access token.",
  },
  inputs: {
    accessToken: {
      label: "Access Token",
      type: "password",
      required: true,
      comments:
        "The access token for the Intercom app, found under **Configure > Authentication** in the Developer Hub. See [Authentication](https://developers.intercom.com/docs/build-an-integration/learn-more/authentication).",
    },
    apiVersion,
    region,
  },
});
