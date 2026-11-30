import { connection } from "@prismatic-io/spectral";

export const mailchimpConnection = connection({
  key: "apiKey",
  display: {
    label: "API Key",
    description: "Authenticate requests to Mailchimp using an API key",
  },
  inputs: {
    apiKey: {
      label: "API Key",
      placeholder: "Enter API key",
      type: "password",
      required: true,
      shown: true,
      comments:
        "The Mailchimp API Key. Generate one in the Mailchimp account under Account > Extras > API Keys, as described in [About API Keys](https://mailchimp.com/help/about-api-keys/). The key includes a data center suffix.",
      example: "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6-us21",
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
