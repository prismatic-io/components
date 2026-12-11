import { input, util } from "@prismatic-io/spectral";
import { connection, deviceId, fetchAll, pagination } from "./common";

const interfaceId = input({
  label: "Interface ID",
  type: "string",
  required: true,
  comments: "The UUID of the interface.",
  placeholder: "Enter interface ID",
  example: "9f8e7d6c-5b4a-4392-8170-6f5e4d3c2b1a",
  clean: util.types.toString,
});

const interfaceIpAddress = input({
  label: "IP Address",
  type: "string",
  required: true,
  comments: "The IP address assigned to the interface.",
  placeholder: "Enter IP address",
  example: "10.10.20.51",
  clean: util.types.toString,
});

export const listInterfacesInputs = {
  connection,
  fetchAll,
  pagination,
};

export const getInterfaceInputs = {
  connection,
  interfaceId,
};

export const listInterfacesByDeviceInputs = {
  connection,
  deviceId,
};

export const getInterfaceByIpInputs = {
  connection,
  ipAddress: interfaceIpAddress,
};
