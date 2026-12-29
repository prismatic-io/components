import { inputs as httpClientInputs } from "@prismatic-io/spectral/dist/clients/http";
import { connection } from "./common";
import { DEVICES_QUERIES_DEVICES_V1 } from "../constants";

const { debugRequest, ...rawHttpInputs } = httpClientInputs;

export const rawRequestInputs = {
  connection,
  ...rawHttpInputs,
  url: {
    ...rawHttpInputs.url,
    comments:
      "The path only, such as /devices/queries/devices/v1. The regional base URL from the connection is prepended.",
    example: DEVICES_QUERIES_DEVICES_V1,
  },
};
