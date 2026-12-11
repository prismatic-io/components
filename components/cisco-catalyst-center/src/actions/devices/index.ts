import { addNetworkDevice } from "./addNetworkDevice";
import { countNetworkDevices } from "./countNetworkDevices";
import { deleteNetworkDevice } from "./deleteNetworkDevice";
import { getNetworkDevice } from "./getNetworkDevice";
import { getNetworkDeviceByIp } from "./getNetworkDeviceByIp";
import { getNetworkDeviceBySerialNumber } from "./getNetworkDeviceBySerialNumber";
import { getNetworkDeviceConfig } from "./getNetworkDeviceConfig";
import { listNetworkDevices } from "./listNetworkDevices";
import { resyncNetworkDevices } from "./resyncNetworkDevices";

export default {
  listNetworkDevices,
  getNetworkDevice,
  getNetworkDeviceByIp,
  getNetworkDeviceBySerialNumber,
  countNetworkDevices,
  getNetworkDeviceConfig,
  addNetworkDevice,
  deleteNetworkDevice,
  resyncNetworkDevices,
};
