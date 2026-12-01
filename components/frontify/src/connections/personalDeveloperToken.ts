import { connection } from "@prismatic-io/spectral";

export const personalDeveloperToken = connection({
  key: "personalDeveloperToken",
  display: {
    label: "Personal Developer Token",
    description:
      "Authenticate using a personal developer token, for private applications or during development.",
  },
  inputs: {
    baseUrl: {
      label: "Base URL",
      type: "string",
      comments:
        "The base URL of the Frontify API. This URL should be provided by the service provider.",
      placeholder: "https://my-example-domain.frontify.com/",
      example: "https://my-example-domain.frontify.com",
      required: true,
    },
    personalDeveloperToken: {
      label: "Token",
      type: "password",
      required: true,
      comments:
        "The personal developer token is used to authenticate with the Frontify API. This token should be provided by the service provider.",
    },
  },
});
