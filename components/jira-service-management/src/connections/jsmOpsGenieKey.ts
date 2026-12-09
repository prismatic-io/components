import { connection } from "@prismatic-io/spectral";

export const jsmOpsGenieKey = connection({
  key: "jsmOpsGenieKey",
  display: {
    label: "Ops Integration API Key",
    description:
      "Authenticate with the JSM Ops Integration Events API using a GenieKey integration API key.",
  },
  inputs: {
    apiKey: {
      label: "API Key",
      type: "password",
      required: true,
      shown: true,
      comments:
        "GenieKey API key generated from a JSM Ops API integration. Find this under Operations > Integrations in the JSM project.",
      example: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    },
  },
});
