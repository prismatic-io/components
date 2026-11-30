import { input, util } from "@prismatic-io/spectral";
import { inputs as httpClientInputs } from "@prismatic-io/spectral/http";
import { BASE_URL } from "../constants";
import { oneDriveConnection } from "./common";

const { debugRequest: _, ...destructuredInputs } = httpClientInputs;

const includeFullResponse = input({
  label: "Include Full Response",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, returns the response status and headers alongside the data, and the response body moves to data.data.",
  clean: util.types.toBool,
});

export const rawRequestInputs = {
  connection: oneDriveConnection,
  ...destructuredInputs,
  url: {
    ...destructuredInputs.url,
    comments: `Input the path only (/me/drive), The base URL is already included (${BASE_URL}). For example, to connect to ${BASE_URL}/me/drive, only /me/drive is entered in this field.`,
    example: "/me/drive",
  },
  includeFullResponse,
};
