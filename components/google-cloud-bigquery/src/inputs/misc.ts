import { input, util } from "@prismatic-io/spectral";
import { inputs as httpClientInputs } from "@prismatic-io/spectral/http";
import { connectionInput } from "./common";

export const version = input({
  label: "API Version",
  type: "string",
  clean: util.types.toString,
  default: "v2",
  comments:
    "The API version to use. This is used to construct the base URL for the request.",
  example: "v2",
  placeholder: "Enter API version",
  required: false,
});

const { debugRequest: _, ...httpInputs } = httpClientInputs;

export const rawRequestInputs = {
  connection: connectionInput,
  version,
  ...httpInputs,
  url: {
    ...httpInputs.url,
    comments:
      "Input the path only (/projects/{projectId}/jobs). The base URL is already included (https://bigquery.googleapis.com/bigquery/{version}). For example, to connect to https://bigquery.googleapis.com/bigquery/v2/projects/{projectId}/jobs, only /projects/{projectId}/jobs is entered in this field.",
    example: "/projects/{projectId}/jobs",
  },
};
