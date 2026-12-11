import { listEnvelope } from "../utils";
import { addNetworkDeviceExamplePayload } from "./devices";

const exampleTaskReference = addNetworkDeviceExamplePayload.data.response;

export const listLegalCommandsExamplePayload = {
  data: listEnvelope([
    "show version",
    "show running-config",
    "show interfaces",
  ]),
};

export const runReadOnlyCommandsExamplePayload = {
  data: { response: exampleTaskReference, version: "1.0" },
};
