import { connection } from "@prismatic-io/spectral";

export const basic = connection({
  key: "Basic",
  display: {
    description:
      "Authenticate requests to WooCommerce with values obtained from your WordPress site.",
    label: "WooCommerce Basic Auth",
  },
  inputs: {
    username: {
      label: "Consumer Key",
      placeholder: "Consumer Key",
      type: "string",
      required: true,
      shown: true,
    },
    password: {
      label: "Consumer Secret",
      placeholder: "Consumer Secret",
      type: "password",
      required: true,
      shown: true,
    },
    domain: {
      label: "Domain",
      placeholder: "Domain",
      type: "string",
      example: "www.mySite.com",
      comments: "Provide a string value for the domain of your WordPress site.",
      required: true,
      shown: true,
    },
  },
});

export default [basic];
