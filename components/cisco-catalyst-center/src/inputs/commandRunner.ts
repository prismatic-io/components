import { input } from "@prismatic-io/spectral";
import { asStringArray, cleanNumber, cleanString } from "../utils";
import { connection } from "./common";

const commands = input({
  label: "Commands",
  type: "string",
  collection: "valuelist",
  required: true,
  comments:
    "The CLI commands to run. Catalyst Center accepts read-only commands only; run List Legal Commands to see the commands the appliance permits.",
  placeholder: "Enter command",
  example: "show version",
  clean: asStringArray,
});

const deviceUuids = input({
  label: "Device IDs",
  type: "string",
  collection: "valuelist",
  required: true,
  comments: "The UUIDs of the devices to run the commands on.",
  placeholder: "Enter device ID",
  example: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
  clean: asStringArray,
});

const name = input({
  label: "Name",
  type: "string",
  required: false,
  comments: "A name for the command request, shown in the Catalyst Center UI.",
  placeholder: "Enter request name",
  example: "getshowrun",
  clean: cleanString,
});

const description = input({
  label: "Description",
  type: "string",
  required: false,
  comments: "A description of why the commands are being run.",
  placeholder: "Enter description",
  example: "Collect running configuration for the change record",
  clean: cleanString,
});

const timeout = input({
  label: "Timeout",
  type: "string",
  required: false,
  comments:
    "How long to wait for the commands to complete, in seconds. Catalyst Center applies its own default when omitted.",
  placeholder: "Enter timeout in seconds",
  example: "60",
  clean: cleanNumber,
});

export const listLegalCommandsInputs = {
  connection,
};

export const runReadOnlyCommandsInputs = {
  connection,
  commands,
  deviceUuids,
  name,
  description,
  timeout,
};
