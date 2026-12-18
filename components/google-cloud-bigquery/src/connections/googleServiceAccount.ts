import { connection } from "@prismatic-io/spectral";

export const googleServiceAccount = connection({
  key: "googleServiceAccount",
  display: {
    label: "Private Key",
    description: "Authenticate using a private key",
  },
  inputs: {
    clientEmail: {
      label: "Client Email",
      placeholder: "Client Email",
      type: "string",
      required: true,
      example: "someone@example.com",
      shown: true,
      comments: "The email address of the client to connect.",
    },
    privateKey: {
      label: "Private Key",
      placeholder: "Private Key",
      type: "text",
      required: true,
      shown: true,
      comments: "The private key of the client to connect.",
    },
    scopes: {
      label: "Scopes",
      placeholder: "Scopes",
      type: "string",
      required: true,
      example:
        "https://www.googleapis.com/auth/bigquery https://www.googleapis.com/auth/cloud-platform https://www.googleapis.com/auth/cloud-platform.read-only",
      default:
        "https://www.googleapis.com/auth/bigquery https://www.googleapis.com/auth/cloud-platform https://www.googleapis.com/auth/cloud-platform.read-only",
      shown: false,
      comments:
        "Space delimited listing of scopes. https://developers.google.com/identity/protocols/oauth2/scopes#bigquery",
    },
  },
});
