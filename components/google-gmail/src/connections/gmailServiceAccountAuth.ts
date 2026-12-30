import { connection } from "@prismatic-io/spectral";

export const gmailServiceAccountAuth = connection({
  key: "gmailServiceAccount",
  display: {
    label: "Service Account",
    description: "Authenticate using a Google service account with domain-wide delegation.",
  },
  inputs: {
    keyFile: {
      label: "Service Account Key File",
      placeholder: "Enter the JSON key file contents from service account",
      comments:
        "The JSON key file for the Google Service Account. Paste the entire contents of the downloaded JSON file. See [Create access credentials](https://developers.google.com/workspace/guides/create-credentials).",
      type: "text",
      required: true,
    },
    user: {
      label: "User",
      placeholder: "Enter user email address",
      type: "string",
      required: true,
      example: "support@yourcompany.com",
      comments:
        "The Google Workspace user email address to impersonate. This must be a valid user in the Workspace domain.",
    },
    scopes: {
      label: "Scopes",
      placeholder: "Enter OAuth scopes (space-separated)",
      type: "string",
      required: true,
      comments:
        "Space-separated list of OAuth permission scopes. See [Gmail API scopes](https://developers.google.com/workspace/gmail/api/auth/scopes) for available scopes.",
      default: "https://mail.google.com/ https://www.googleapis.com/auth/pubsub",
      example:
        "https://www.googleapis.com/auth/gmail.readonly https://www.googleapis.com/auth/gmail.send",
    },
  },
});
