import { input, util } from "@prismatic-io/spectral";
import { inputs as httpClientInputs } from "@prismatic-io/spectral/http";
import { connectionInput } from "./common";

const { debugRequest: _, ...httpRawRequestInputs } = httpClientInputs;

const version = input({
  label: "API Version",
  type: "string",
  clean: util.types.toString,
  default: "v1",
  comments: "The API version to use for constructing the base URL for requests.",
  required: false,
  example: "v1",
  placeholder: "Enter API version",
});

export const rawRequestInputs = {
  connection: connectionInput,
  version,
  ...httpRawRequestInputs,
  url: {
    ...httpRawRequestInputs.url,
    comments:
      "Input the path only (/projects/{projectId}/topics), The base URL is already included (https://pubsub.googleapis.com/{version}). For example, to connect to https://pubsub.googleapis.com/v1/projects/{projectId}/topics, only /projects/{projectId}/topics is entered in this field.",
    example: "/projects/{projectId}/topics",
  },
};
