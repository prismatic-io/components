import { connection } from "@prismatic-io/spectral";

export const vertexAIConnection = connection({
  key: "vertexAIConnection",
  display: {
    label: "Service Account",
    description:
      "Authenticate requests to Google Gemini via Vertex AI using a service account.",
  },
  inputs: {
    projectId: {
      label: "Project ID",
      placeholder: "Enter project ID",
      type: "string",
      required: true,
      shown: true,
      comments:
        "The Google Cloud project ID associated with the Vertex AI API. Find it in the project selector of the Google Cloud Console. See [Create projects](https://docs.cloud.google.com/resource-manager/docs/creating-managing-projects).",
      example: "my-project-123",
    },
    region: {
      label: "Region",
      placeholder: "Enter region",
      type: "string",
      required: true,
      shown: true,
      comments:
        "The region to use for API requests. See [available regions](https://docs.cloud.google.com/gemini/platform/resources/locations).",
      example: "us-central1",
    },
    clientEmail: {
      label: "Client Email",
      placeholder: "Enter client email",
      type: "string",
      required: true,
      shown: true,
      comments:
        "The service account email address used to authenticate with Google Cloud. It is the client_email value in the service account key file. See [Create service accounts](https://docs.cloud.google.com/iam/docs/service-accounts-create).",
      example: "my-service-account@my-project-123.iam.gserviceaccount.com",
    },
    privateKey: {
      label: "Private Key",
      placeholder: "Enter private key",
      type: "password",
      required: true,
      shown: true,
      comments:
        "The private key from the service account credentials used for authentication.",
      example:
        "-----BEGIN PRIVATE KEY-----\\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASC...\\n-----END PRIVATE KEY-----\\n",
    },
  },
});
