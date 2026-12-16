import { connection } from "@prismatic-io/spectral";

export const googlePrivateKeyConnection = connection({
  key: "privateKey",
  display: {
    label: "Google Pub/Sub Private Key",
    description:
      "Authenticate requests to Google Cloud Pub/Sub using values obtained from the Google Cloud Platform.",
  },
  inputs: {
    clientEmail: {
      label: "Client Email",
      placeholder: "Enter service account email",
      type: "string",
      required: true,
      example: "my-service-account@my-project.iam.gserviceaccount.com",
      shown: true,
      comments:
        "The service account email address from the Google Cloud service account JSON key file.",
    },
    privateKey: {
      label: "Private Key",
      placeholder: "Enter private key from service account JSON",
      type: "text",
      required: true,
      shown: true,
      example:
        "-----BEGIN PRIVATE KEY-----\\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASC...\\n-----END PRIVATE KEY-----\\n",
      comments:
        "The private key from the Google Cloud service account JSON key file. This should be the entire key value including the BEGIN and END markers.",
    },
    projectId: {
      label: "Project ID",
      placeholder: "Enter project ID",
      type: "string",
      required: true,
      shown: true,
      example: "my-gcp-project-123456",
      comments:
        "The Google Cloud project ID that contains the Pub/Sub resources. This is the project_id value in the service account JSON key file.",
    },
    scopes: {
      label: "Scopes",
      placeholder: "Enter space-separated OAuth scopes",
      type: "string",
      required: true,
      shown: true,
      comments:
        "Space-delimited list of OAuth 2.0 scopes. See [OAuth 2.0 Scopes for Google APIs](https://developers.google.com/identity/protocols/oauth2/scopes#pubsub) for more information.",
      default:
        "https://www.googleapis.com/auth/cloud-platform https://www.googleapis.com/auth/pubsub",
    },
  },
});
